package com.irriclim.cultureservice.repository;

import com.irriclim.cultureservice.entity.Emplacement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmplacementRepository extends JpaRepository<Emplacement, Long> {

    // Trouver tous les emplacements d'un utilisateur
    List<Emplacement> findByUserId(String userId);

    // Trouver un emplacement par nom
    Optional<Emplacement> findByNom(String nom);

    // Trouver un emplacement par nom et utilisateur
    Optional<Emplacement> findByUserIdAndNom(String userId, String nom);

    // Trouver les emplacements par type
    List<Emplacement> findByTypeEmplacement(String typeEmplacement);

    // Trouver les emplacements par type et utilisateur
    List<Emplacement> findByUserIdAndTypeEmplacement(String userId, String typeEmplacement);
}
