package com.irriclim.cultureservice.service;

import com.irriclim.cultureservice.entity.Culture;
import com.irriclim.cultureservice.entity.enums.TypeAgrume;
import com.irriclim.cultureservice.exception.ResourceNotFoundException;
import com.irriclim.cultureservice.repository.CultureRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class CultureService {

    private final CultureRepository cultureRepository;

    // Lister toutes les cultures de l'utilisateur
    public List<Culture> getAllCultures(String userId) {
        log.info("Récupération de toutes les cultures pour l'utilisateur : {}", userId);
        return cultureRepository.findByUserId(userId);
    }

    // Récupérer une culture par ID pour un utilisateur spécifique
    public Culture getCultureById(Long id, String userId) {
        log.info("Récupération de la culture avec l'ID : {} pour l'utilisateur : {}", id, userId);
        return cultureRepository.findById(id)
                .filter(culture -> culture.getUserId().equals(userId))
                .orElseThrow(() -> new ResourceNotFoundException("Culture", "id", id));
    }

    // Récupérer les cultures d'une parcelle pour un utilisateur spécifique
    public List<Culture> getCulturesByParcelleId(Long parcelleId, String userId) {
        log.info("Récupération des cultures pour la parcelle : {} et l'utilisateur : {}", parcelleId, userId);
        return cultureRepository.findByUserIdAndParcelleId(userId, parcelleId);
    }

    // Créer une nouvelle culture
    public Culture creerCulture(Culture culture, String userId) {
        log.info("Création d'une nouvelle culture : {} pour la parcelle {} et l'utilisateur {}",
                culture.getTypeAgrume(), culture.getParcelleId(), userId);
        culture.setUserId(userId);
        return cultureRepository.save(culture);
    }

    // Modifier une culture
    public Culture modifierCulture(Long id, Culture cultureModifiee, String userId) {
        log.info("Modification de la culture avec l'ID : {} pour l'utilisateur : {}", id, userId);
        return cultureRepository.findById(id)
                .filter(culture -> culture.getUserId().equals(userId))
                .map(culture -> {
                    culture.setParcelleId(cultureModifiee.getParcelleId());
                    culture.setTypeAgrume(cultureModifiee.getTypeAgrume());
                    culture.setSaison(cultureModifiee.getSaison());
                    culture.setStadePhenologique(cultureModifiee.getStadePhenologique());
                    culture.setKcCulture(cultureModifiee.getKcCulture());
                    return cultureRepository.save(culture);
                })
                .orElseThrow(() -> new ResourceNotFoundException("Culture", "id", id));
    }

    // Supprimer une culture
    public void supprimerCulture(Long id, String userId) {
        log.info("Suppression de la culture avec l'ID : {} pour l'utilisateur : {}", id, userId);
        Culture culture = cultureRepository.findById(id)
                .filter(c -> c.getUserId().equals(userId))
                .orElseThrow(() -> new ResourceNotFoundException("Culture", "id", id));
        cultureRepository.delete(culture);
    }

    // Récupérer les cultures par type d'agrume pour un utilisateur spécifique
    public List<Culture> getCulturesByTypeAgrume(TypeAgrume typeAgrume, String userId) {
        log.info("Récupération des cultures de type : {} pour l'utilisateur : {}", typeAgrume, userId);
        return cultureRepository.findByUserIdAndTypeAgrume(userId, typeAgrume);
    }

    // Compter le nombre total de cultures pour un utilisateur
    public long countCultures(String userId) {
        log.info("Comptage du nombre total de cultures pour l'utilisateur : {}", userId);
        return cultureRepository.findByUserId(userId).size(); // Simple count by filtering
    }
}
