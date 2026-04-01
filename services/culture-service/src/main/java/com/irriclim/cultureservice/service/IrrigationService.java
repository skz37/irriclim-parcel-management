package com.irriclim.cultureservice.service;

import com.irriclim.cultureservice.entity.Irrigation;
import com.irriclim.cultureservice.exception.ResourceNotFoundException;
import com.irriclim.cultureservice.repository.IrrigationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class IrrigationService {

    private final IrrigationRepository irrigationRepository;

    // Créer une nouvelle irrigation
    public Irrigation creerIrrigation(Irrigation irrigation) {
        log.info("Création d'une nouvelle irrigation pour la culture : {}", irrigation.getCultureId());
        return irrigationRepository.save(irrigation);
    }

    // Récupérer toutes les irrigations d'une culture
    public List<Irrigation> getIrrigationsByCultureId(Long cultureId) {
        log.info("Récupération des irrigations pour la culture : {}", cultureId);
        return irrigationRepository.findByCultureId(cultureId);
    }

    // Récupérer une irrigation par ID
    public Optional<Irrigation> getIrrigationById(Long id) {
        log.info("Récupération de l'irrigation avec l'ID : {}", id);
        return irrigationRepository.findById(id);
    }

    // Récupérer les irrigations dans une période
    public List<Irrigation> getIrrigationsPeriode(Long cultureId, LocalDate dateDebut, LocalDate dateFin) {
        log.info("Récupération des irrigations entre {} et {} pour la culture : {}", dateDebut, dateFin, cultureId);
        return irrigationRepository.findByCultureIdAndDateIrrigationBetween(cultureId, dateDebut, dateFin);
    }

    // Calculer la quantité totale d'eau
    public BigDecimal calculerQuantiteTotale(Long cultureId) {
        log.info("Calcul de la quantité totale d'eau pour la culture : {}", cultureId);
        BigDecimal quantite = irrigationRepository.calculerQuantiteTotale(cultureId);
        return quantite != null ? quantite : BigDecimal.ZERO;
    }

    // Calculer la quantité d'eau sur une période
    public BigDecimal calculerQuantitePeriode(Long cultureId, LocalDate dateDebut, LocalDate dateFin) {
        log.info("Calcul de la quantité d'eau entre {} et {} pour la culture : {}", dateDebut, dateFin, cultureId);
        BigDecimal quantite = irrigationRepository.calculerQuantitePeriode(cultureId, dateDebut, dateFin);
        return quantite != null ? quantite : BigDecimal.ZERO;
    }

    // Récupérer les dernières irrigations
    public List<Irrigation> getDernieresIrrigations(Long cultureId) {
        log.info("Récupération des dernières irrigations pour la culture : {}", cultureId);
        return irrigationRepository.findDernieresIrrigations(cultureId);
    }

    // Mettre à jour une irrigation
    public Irrigation mettreAJourIrrigation(Long id, Irrigation irrigationModifiee) {
        log.info("Mise à jour de l'irrigation avec l'ID : {}", id);
        return irrigationRepository.findById(id)
                .map(irrigation -> {
                    irrigation.setDateIrrigation(irrigationModifiee.getDateIrrigation());
                    irrigation.setQuantiteEauMm(irrigationModifiee.getQuantiteEauMm());
                    irrigation.setDureeMinutes(irrigationModifiee.getDureeMinutes());
                    irrigation.setTypeIrrigation(irrigationModifiee.getTypeIrrigation());
                    irrigation.setNotes(irrigationModifiee.getNotes());
                    return irrigationRepository.save(irrigation);
                })
                .orElseThrow(() -> new ResourceNotFoundException("Irrigation", "id", id));
    }

    // Supprimer une irrigation
    public void supprimerIrrigation(Long id) {
        log.info("Suppression de l'irrigation avec l'ID : {}", id);
        irrigationRepository.deleteById(id);
    }
}
