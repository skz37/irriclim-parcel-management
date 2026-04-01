package com.irriclim.cultureservice.service;

import com.irriclim.cultureservice.entity.Alerte;
import com.irriclim.cultureservice.exception.ResourceNotFoundException;
import com.irriclim.cultureservice.repository.AlerteRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class AlerteService {

    private final AlerteRepository alerteRepository;

    // Créer une nouvelle alerte
    public Alerte creerAlerte(Alerte alerte) {
        log.info("Création d'une nouvelle alerte pour la culture : {}", alerte.getCultureId());
        return alerteRepository.save(alerte);
    }

    // Récupérer toutes les alertes d'une culture
    public List<Alerte> getAlertesByCultureId(Long cultureId) {
        log.info("Récupération des alertes pour la culture : {}", cultureId);
        return alerteRepository.findByCultureId(cultureId);
    }

    // Récupérer une alerte par ID
    public Optional<Alerte> getAlerteById(Long id) {
        log.info("Récupération de l'alerte avec l'ID : {}", id);
        return alerteRepository.findById(id);
    }

    // Récupérer les alertes actives
    public List<Alerte> getAlertesActives() {
        log.info("Récupération de toutes les alertes actives");
        return alerteRepository.findByStatut("Active");
    }

    // Récupérer les alertes actives d'une culture
    public List<Alerte> getAlertesActivesByCulture(Long cultureId) {
        log.info("Récupération des alertes actives pour la culture : {}", cultureId);
        return alerteRepository.findByCultureIdAndStatut(cultureId, "Active");
    }

    // Récupérer les alertes urgentes
    public List<Alerte> getAlertesUrgentes() {
        log.info("Récupération des alertes urgentes");
        return alerteRepository.findAlertesUrgentes();
    }

    // Récupérer les alertes par sévérité
    public List<Alerte> getAlertesBySeverite(String severite) {
        log.info("Récupération des alertes avec la sévérité : {}", severite);
        return alerteRepository.findBySeverite(severite);
    }

    // Compter les alertes actives pour une culture
    public Long compterAlertesActives(Long cultureId) {
        log.info("Comptage des alertes actives pour la culture : {}", cultureId);
        return alerteRepository.compterAlertesActives(cultureId);
    }

    // Résoudre une alerte
    public Alerte resoudreAlerte(Long id, String resoluePar) {
        log.info("Résolution de l'alerte avec l'ID : {}", id);
        return alerteRepository.findById(id)
                .map(alerte -> {
                    alerte.setStatut("Résolue");
                    alerte.setResolueLe(LocalDateTime.now());
                    alerte.setResoluePar(resoluePar);
                    return alerteRepository.save(alerte);
                })
                .orElseThrow(() -> new ResourceNotFoundException("Alerte", "id", id));
    }

    // Ignorer une alerte
    public Alerte ignorerAlerte(Long id, String resoluePar) {
        log.info("Ignorage de l'alerte avec l'ID : {}", id);
        return alerteRepository.findById(id)
                .map(alerte -> {
                    alerte.setStatut("Ignorée");
                    alerte.setResolueLe(LocalDateTime.now());
                    alerte.setResoluePar(resoluePar);
                    return alerteRepository.save(alerte);
                })
                .orElseThrow(() -> new ResourceNotFoundException("Alerte", "id", id));
    }

    // Supprimer une alerte
    public void supprimerAlerte(Long id) {
        log.info("Suppression de l'alerte avec l'ID : {}", id);
        alerteRepository.deleteById(id);
    }

    // Récupérer les dernières alertes
    public List<Alerte> getDernieresAlertes(Long cultureId) {
        log.info("Récupération des dernières alertes pour la culture : {}", cultureId);
        return alerteRepository.findDernieresAlertes(cultureId);
    }
}
