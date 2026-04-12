package com.irriclim.parcelservice.service;

import com.irriclim.parcelservice.dto.ParcelleDto;
import com.irriclim.parcelservice.exception.RessourceNonTrouveeException;
import com.irriclim.parcelservice.mapper.ParcelleMapper;
import com.irriclim.parcelservice.model.Parcelle;
import com.irriclim.parcelservice.repository.ParcelleRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Implémentation du service Parcelle — Logique métier.
 *
 * Principes SOLID :
 * S — Responsabilité unique : logique métier des parcelles
 * O — Ouvert/Fermé : implémente l'interface, extensible
 * L — Substitution de Liskov : remplace l'interface
 * D — Dépend de l'abstraction ParcelleRepository
 *
 * Couplage faible :
 * - Injection par constructeur
 * - Dépend d'interfaces
 * - Ne retourne jamais d'entités JPA (toujours des DTOs)
 */
@Service
@Transactional(readOnly = true)
public class ParcelleServiceImpl implements ParcelleService {

    private static final Logger log = LoggerFactory.getLogger(ParcelleServiceImpl.class);

    private final ParcelleRepository parcelleRepository;
    private final ParcelleMapper parcelleMapper;

    public ParcelleServiceImpl(ParcelleRepository parcelleRepository, ParcelleMapper parcelleMapper) {
        this.parcelleRepository = parcelleRepository;
        this.parcelleMapper = parcelleMapper;
    }

    @Override
    public List<ParcelleDto> recupererToutesParcelles() {
        log.info("Récupération de toutes les parcelles");
        return parcelleRepository.findAll()
                .stream()
                .map(p -> parcelleMapper.versDto(p))
                .collect(Collectors.toList());
    }

    @Override
    public ParcelleDto recupererParcelleParId(Long id) {
        log.info("Récupération de la parcelle avec l'id : {}", id);
        Parcelle parcelle = parcelleRepository.findById(id)
                .orElseThrow(() -> new RessourceNonTrouveeException("Parcelle", id));
        return parcelleMapper.versDto(parcelle);
    }

    @Override
    @Transactional
    public ParcelleDto creerParcelle(ParcelleDto dto) {
        log.info("Création d'une nouvelle parcelle : {}", dto.getNom());
        Parcelle parcelle = parcelleMapper.versEntite(dto);
        Parcelle sauvegardee = parcelleRepository.save(parcelle);
        log.info("Parcelle créée avec l'id : {}", sauvegardee.getId());
        return parcelleMapper.versDto(sauvegardee);
    }

    @Override
    @Transactional
    public ParcelleDto modifierParcelle(Long id, ParcelleDto dto) {
        log.info("Modification de la parcelle avec l'id : {}", id);
        Parcelle existante = parcelleRepository.findById(id)
                .orElseThrow(() -> new RessourceNonTrouveeException("Parcelle", id));

        parcelleMapper.mettreAJourEntite(existante, dto);
        Parcelle sauvegardee = parcelleRepository.save(existante);
        log.info("Parcelle modifiée : {}", sauvegardee.getId());
        return parcelleMapper.versDto(sauvegardee);
    }

    @Override
    @Transactional
    public void supprimerParcelle(Long id) {
        log.info("Suppression de la parcelle avec l'id : {}", id);
        if (!parcelleRepository.existsById(id)) {
            throw new RessourceNonTrouveeException("Parcelle", id);
        }
        parcelleRepository.deleteById(id);
        log.info("Parcelle supprimée : {}", id);
    }

    @Override
    public Map<String, Object> recupererStatistiques() {
        log.info("Calcul des statistiques des parcelles");
        List<Parcelle> toutesLesParcelles = parcelleRepository.findAll();

        Map<String, Object> stats = new HashMap<>();
        stats.put("total_parcelles", toutesLesParcelles.size());
        stats.put("parcelles_actives", parcelleRepository.countByStatut("Active"));
        stats.put("parcelles_inactives", parcelleRepository.countByStatut("Inactive"));

        double surfaceTotale = toutesLesParcelles.stream()
                .filter(p -> p.getSurfaceHa() != null)
                .mapToDouble(Parcelle::getSurfaceHa)
                .sum();
        stats.put("surface_totale_ha", Math.round(surfaceTotale * 100.0) / 100.0);

        double surfaceMoyenne = toutesLesParcelles.stream()
                .filter(p -> p.getSurfaceHa() != null)
                .mapToDouble(Parcelle::getSurfaceHa)
                .average()
                .orElse(0.0);
        stats.put("surface_moyenne_ha", Math.round(surfaceMoyenne * 100.0) / 100.0);

        double densiteMoyenne = toutesLesParcelles.stream()
                .filter(p -> p.getDensiteArbresHa() != null)
                .mapToInt(Parcelle::getDensiteArbresHa)
                .average()
                .orElse(0.0);
        stats.put("densite_moyenne_arbres_ha", Math.round(densiteMoyenne * 100.0) / 100.0);

        return stats;
    }

    @Override
    public List<ParcelleDto> rechercherParcelles(String terme) {
        log.info("Recherche de parcelles avec le terme : {}", terme);
        return parcelleRepository.rechercherParNomOuAdresse(terme)
                .stream()
                .map(p -> parcelleMapper.versDto(p))
                .collect(Collectors.toList());
    }

    @Override
    public List<ParcelleDto> filtrerParStatut(String statut) {
        log.info("Filtrage des parcelles par statut : {}", statut);
        return parcelleRepository.findByStatut(statut)
                .stream()
                .map(p -> parcelleMapper.versDto(p))
                .collect(Collectors.toList());
    }
}
