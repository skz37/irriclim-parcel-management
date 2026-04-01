package com.irriclim.cultureservice.repository;

import com.irriclim.cultureservice.entity.VarieteCulture;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface VarieteCultureRepository extends JpaRepository<VarieteCulture, Long> {

    // Trouver toutes les variétés d'une culture
    List<VarieteCulture> findByNomCulture(String nomCulture);

    // Trouver une variété spécifique
    Optional<VarieteCulture> findByNomCultureAndNomVariete(String nomCulture, String nomVariete);

    // Trouver les variétés par besoin en eau
    List<VarieteCulture> findByBesoinsEauDefaut(String besoinsEauDefaut);

    // Trouver toutes les cultures distinctes
    List<VarieteCulture> findDistinctByNomCulture(String nomCulture);
}
