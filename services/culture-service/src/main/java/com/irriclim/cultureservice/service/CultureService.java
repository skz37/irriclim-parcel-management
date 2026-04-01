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

    // Lister toutes les cultures
    public List<Culture> getAllCultures() {
        log.info("Récupération de toutes les cultures");
        return cultureRepository.findAll();
    }

    // Récupérer une culture par ID
    public Culture getCultureById(Long id) {
        log.info("Récupération de la culture avec l'ID : {}", id);
        return cultureRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Culture", "id", id));
    }

    // Récupérer les cultures d'une parcelle
    public List<Culture> getCulturesByParcelleId(Long parcelleId) {
        log.info("Récupération des cultures pour la parcelle : {}", parcelleId);
        return cultureRepository.findByParcelleId(parcelleId);
    }

    // Créer une nouvelle culture
    public Culture creerCulture(Culture culture) {
        log.info("Création d'une nouvelle culture : {} pour la parcelle {}",
                culture.getTypeAgrume(), culture.getParcelleId());
        return cultureRepository.save(culture);
    }

    // Modifier une culture
    public Culture modifierCulture(Long id, Culture cultureModifiee) {
        log.info("Modification de la culture avec l'ID : {}", id);
        return cultureRepository.findById(id)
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
    public void supprimerCulture(Long id) {
        log.info("Suppression de la culture avec l'ID : {}", id);
        if (!cultureRepository.existsById(id)) {
            throw new ResourceNotFoundException("Culture", "id", id);
        }
        cultureRepository.deleteById(id);
    }

    // Récupérer les cultures par type d'agrume
    public List<Culture> getCulturesByTypeAgrume(TypeAgrume typeAgrume) {
        log.info("Récupération des cultures de type : {}", typeAgrume);
        return cultureRepository.findByTypeAgrume(typeAgrume);
    }
}
