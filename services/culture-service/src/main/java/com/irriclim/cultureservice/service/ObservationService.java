package com.irriclim.cultureservice.service;

import com.irriclim.cultureservice.entity.Observation;
import com.irriclim.cultureservice.exception.ResourceNotFoundException;
import com.irriclim.cultureservice.repository.ObservationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ObservationService {

    private final ObservationRepository observationRepository;

    // Créer une nouvelle observation
    public Observation creerObservation(Observation observation) {
        log.info("Création d'une nouvelle observation pour la culture : {}", observation.getCultureId());
        return observationRepository.save(observation);
    }

    // Récupérer toutes les observations d'une culture
    public List<Observation> getObservationsByCultureId(Long cultureId) {
        log.info("Récupération des observations pour la culture : {}", cultureId);
        return observationRepository.findByCultureId(cultureId);
    }

    // Récupérer une observation par ID
    public Optional<Observation> getObservationById(Long id) {
        log.info("Récupération de l'observation avec l'ID : {}", id);
        return observationRepository.findById(id);
    }

    // Récupérer les observations par type
    public List<Observation> getObservationsByType(Long cultureId, String typeObservation) {
        log.info("Récupération des observations de type : {} pour la culture : {}", typeObservation, cultureId);
        return observationRepository.findByCultureIdAndTypeObservation(cultureId, typeObservation);
    }

    // Récupérer les observations dans une période
    public List<Observation> getObservationsPeriode(Long cultureId, LocalDate dateDebut, LocalDate dateFin) {
        log.info("Récupération des observations entre {} et {} pour la culture : {}", dateDebut, dateFin, cultureId);
        return observationRepository.findByCultureIdAndDateObservationBetween(cultureId, dateDebut, dateFin);
    }

    // Récupérer les dernières observations
    public List<Observation> getDernieresObservations(Long cultureId) {
        log.info("Récupération des dernières observations pour la culture : {}", cultureId);
        return observationRepository.findDernieresObservations(cultureId);
    }

    // Mettre à jour une observation
    public Observation mettreAJourObservation(Long id, Observation observationModifiee) {
        log.info("Mise à jour de l'observation avec l'ID : {}", id);
        return observationRepository.findById(id)
                .map(observation -> {
                    observation.setDateObservation(observationModifiee.getDateObservation());
                    observation.setTypeObservation(observationModifiee.getTypeObservation());
                    observation.setDescription(observationModifiee.getDescription());
                    observation.setTemperatureRelevee(observationModifiee.getTemperatureRelevee());
                    observation.setHumiditeSol(observationModifiee.getHumiditeSol());
                    observation.setEtatSante(observationModifiee.getEtatSante());
                    observation.setPhotosUrl(observationModifiee.getPhotosUrl());
                    return observationRepository.save(observation);
                })
                .orElseThrow(() -> new ResourceNotFoundException("Observation", "id", id));
    }

    // Supprimer une observation
    public void supprimerObservation(Long id) {
        log.info("Suppression de l'observation avec l'ID : {}", id);
        observationRepository.deleteById(id);
    }
}
