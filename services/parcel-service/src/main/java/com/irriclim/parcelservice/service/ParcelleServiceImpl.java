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
    public List<ParcelleDto> recupererToutesParcelles(String userId) {
        log.info("Récupération de toutes les parcelles pour l'utilisateur : {}", userId);
        return parcelleRepository.findByUserId(userId)
                .stream()
                .map(p -> parcelleMapper.versDto(p))
                .collect(Collectors.toList());
    }

    @Override
    public ParcelleDto recupererParcelleParId(Long id, String userId) {
        log.info("Récupération de la parcelle avec l'id : {} pour l'utilisateur : {}", id, userId);
        Parcelle parcelle = parcelleRepository.findById(id)
                .filter(p -> p.getUserId().equals(userId))
                .orElseThrow(() -> new RessourceNonTrouveeException("Parcelle", id));
        return parcelleMapper.versDto(parcelle);
    }

    @Override
    @Transactional
    public ParcelleDto creerParcelle(ParcelleDto dto, String userId) {
        log.info("Création d'une nouvelle parcelle : {} pour l'utilisateur : {}", dto.getNom(), userId);
        Parcelle parcelle = parcelleMapper.versEntite(dto);
        parcelle.setUserId(userId);
        Parcelle sauvegardee = parcelleRepository.save(parcelle);
        log.info("Parcelle créée avec l'id : {}", sauvegardee.getId());
        return parcelleMapper.versDto(sauvegardee);
    }

    @Override
    @Transactional
    public ParcelleDto modifierParcelle(Long id, ParcelleDto dto, String userId) {
        log.info("Modification de la parcelle avec l'id : {} pour l'utilisateur : {}", id, userId);
        Parcelle existante = parcelleRepository.findById(id)
                .filter(p -> p.getUserId().equals(userId))
                .orElseThrow(() -> new RessourceNonTrouveeException("Parcelle", id));

        parcelleMapper.mettreAJourEntite(existante, dto);
        Parcelle sauvegardee = parcelleRepository.save(existante);
        log.info("Parcelle modifiée : {}", sauvegardee.getId());
        return parcelleMapper.versDto(sauvegardee);
    }

    @Override
    @Transactional
    public void supprimerParcelle(Long id, String userId) {
        log.info("Suppression de la parcelle avec l'id : {} pour l'utilisateur : {}", id, userId);
        Parcelle parcelle = parcelleRepository.findById(id)
                .filter(p -> p.getUserId().equals(userId))
                .orElseThrow(() -> new RessourceNonTrouveeException("Parcelle", id));
        parcelleRepository.delete(parcelle);
        log.info("Parcelle supprimée : {}", id);
    }

    @Override
    public Map<String, Object> recupererStatistiques(String userId) {
        log.info("Calcul des statistiques des parcelles pour l'utilisateur : {} (Optimisé)", userId);
        
        long totalParcelles = parcelleRepository.countByUserId(userId);
        long parcellesActives = parcelleRepository.countByUserIdAndStatut(userId, "Active");
        long parcellesInactives = parcelleRepository.countByUserIdAndStatut(userId, "Inactive");
        Double surfaceTotale = parcelleRepository.sumSurfaceHa(userId);
        
        Map<String, Object> stats = new HashMap<>();
        stats.put("total_parcelles", totalParcelles);
        stats.put("parcelles_actives", parcellesActives);
        stats.put("parcelles_inactives", parcellesInactives);
        stats.put("surface_totale_ha", surfaceTotale != null ? Math.round(surfaceTotale * 100.0) / 100.0 : 0.0);

        if (totalParcelles > 0) {
            stats.put("surface_moyenne_ha", surfaceTotale != null ? Math.round((surfaceTotale / totalParcelles) * 100.0) / 100.0 : 0.0);
        } else {
            stats.put("surface_moyenne_ha", 0.0);
        }

        return stats;
    }

    @Override
    public List<ParcelleDto> rechercherParcelles(String terme, String userId) {
        log.info("Recherche de parcelles avec le terme : {} pour l'utilisateur : {}", terme, userId);
        return parcelleRepository.rechercherParNomOuAdresse(terme, userId)
                .stream()
                .map(p -> parcelleMapper.versDto(p))
                .collect(Collectors.toList());
    }

    @Override
    public List<ParcelleDto> filtrerParStatut(String statut, String userId) {
        log.info("Filtrage des parcelles par statut : {} pour l'utilisateur : {}", statut, userId);
        return parcelleRepository.findByUserIdAndStatut(userId, statut)
                .stream()
                .map(p -> parcelleMapper.versDto(p))
                .collect(Collectors.toList());
    }

    @Override
    public List<ParcelleDto> recupererParcellesRecentes(String userId) {
        log.info("Récupération des 3 parcelles les plus récentes pour l'utilisateur : {}", userId);
        return parcelleRepository.findTop3ByUserIdOrderByIdDesc(userId)
                .stream()
                .map(p -> parcelleMapper.versDto(p))
                .collect(Collectors.toList());
    }
}
