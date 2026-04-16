package com.irriclim.parcelservice.repository;

import com.irriclim.parcelservice.model.Parcelle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository JPA — Accès aux données des parcelles.
 *
 * Principes SOLID :
 * I — Interface segregation : méthodes spécifiques aux besoins
 * D — Inversion de dépendance : Spring injecte l'implémentation
 *
 * Toutes les méthodes sont nommées en français.
 */
@Repository
public interface ParcelleRepository extends JpaRepository<Parcelle, Long> {

    /**
     * Recherche les parcelles par nom ou adresse (insensible à la casse).
     */
    @Query("SELECT p FROM Parcelle p WHERE (p.userId = :userId) AND (" +
            "LOWER(p.nom) LIKE LOWER(CONCAT('%', :terme, '%')) OR " +
            "LOWER(p.adresse) LIKE LOWER(CONCAT('%', :terme, '%')))")
    List<Parcelle> rechercherParNomOuAdresse(@Param("terme") String terme, @Param("userId") String userId);

    /**
     * Filtre les parcelles par statut.
     */
    List<Parcelle> findByUserId(String userId);

    List<Parcelle> findByUserIdAndStatut(String userId, String statut);

    List<Parcelle> findByUserIdAndTypeSol(String userId, String typeSol);

    List<Parcelle> findByUserIdAndTypeIrrigation(String userId, String typeIrrigation);

    /**
     * Compte les parcelles par statut.
     */
    long countByUserIdAndStatut(String userId, String statut);

    long countByUserId(String userId);

    /**
     * Somme totale de la surface de toutes les parcelles.
     */
    @Query("SELECT SUM(p.surfaceHa) FROM Parcelle p WHERE p.userId = :userId")
    Double sumSurfaceHa(@Param("userId") String userId);

    /**
     * Récupère les 3 dernières parcelles créées.
     */
    List<Parcelle> findTop3ByUserIdOrderByIdDesc(String userId);
}
