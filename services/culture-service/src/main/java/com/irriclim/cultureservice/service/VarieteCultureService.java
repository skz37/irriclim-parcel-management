package com.irriclim.cultureservice.service;

import com.irriclim.cultureservice.entity.VarieteCulture;
import com.irriclim.cultureservice.exception.ResourceNotFoundException;
import com.irriclim.cultureservice.repository.VarieteCultureRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class VarieteCultureService {

    private final VarieteCultureRepository varieteCultureRepository;

    // Créer une nouvelle variété
    public VarieteCulture creerVariete(VarieteCulture variete) {
        log.info("Création d'une nouvelle variété : {} - {}", variete.getNomCulture(), variete.getNomVariete());
        return varieteCultureRepository.save(variete);
    }

    // Récupérer toutes les variétés
    public List<VarieteCulture> getAllVarietes() {
        log.info("Récupération de toutes les variétés");
        return varieteCultureRepository.findAll();
    }

    // Récupérer une variété par ID
    public Optional<VarieteCulture> getVarieteById(Long id) {
        log.info("Récupération de la variété avec l'ID : {}", id);
        return varieteCultureRepository.findById(id);
    }

    // Récupérer les variétés d'une culture
    public List<VarieteCulture> getVarietesByNomCulture(String nomCulture) {
        log.info("Récupération des variétés pour la culture : {}", nomCulture);
        return varieteCultureRepository.findByNomCulture(nomCulture);
    }

    // Récupérer une variété spécifique
    public Optional<VarieteCulture> getVarieteByNomCultureEtVariete(String nomCulture, String nomVariete) {
        log.info("Récupération de la variété : {} - {}", nomCulture, nomVariete);
        return varieteCultureRepository.findByNomCultureAndNomVariete(nomCulture, nomVariete);
    }

    // Mettre à jour une variété
    public VarieteCulture mettreAJourVariete(Long id, VarieteCulture varieteModifiee) {
        log.info("Mise à jour de la variété avec l'ID : {}", id);
        return varieteCultureRepository.findById(id)
                .map(variete -> {
                    variete.setNomCulture(varieteModifiee.getNomCulture());
                    variete.setNomVariete(varieteModifiee.getNomVariete());
                    variete.setDureeCroissanceJours(varieteModifiee.getDureeCroissanceJours());
                    variete.setBesoinsEauDefaut(varieteModifiee.getBesoinsEauDefaut());
                    variete.setTemperatureMin(varieteModifiee.getTemperatureMin());
                    variete.setTemperatureMax(varieteModifiee.getTemperatureMax());
                    variete.setTemperatureOptimale(varieteModifiee.getTemperatureOptimale());
                    variete.setDescription(varieteModifiee.getDescription());
                    return varieteCultureRepository.save(variete);
                })
                .orElseThrow(() -> new ResourceNotFoundException("Variété", "id", id));
    }

    // Supprimer une variété
    public void supprimerVariete(Long id) {
        log.info("Suppression de la variété avec l'ID : {}", id);
        varieteCultureRepository.deleteById(id);
    }
}
