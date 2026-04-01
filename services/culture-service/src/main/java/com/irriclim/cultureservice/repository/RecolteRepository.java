package com.irriclim.cultureservice.repository;

import com.irriclim.cultureservice.entity.Recolte;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface RecolteRepository extends JpaRepository<Recolte, Long> {

    // Trouver toutes les récoltes d'une culture
    List<Recolte> findByCultureId(Long cultureId);

    // Trouver les récoltes dans une période
    List<Recolte> findByCultureIdAndDateRecolteBetween(
            Long cultureId,
            LocalDate dateDebut,
            LocalDate dateFin);

    // Trouver les récoltes par qualité
    List<Recolte> findByCultureIdAndQualite(Long cultureId, String qualite);

    // Calculer la quantité totale récoltée
    @Query("SELECT SUM(r.quantiteRecoltee) FROM Recolte r WHERE r.cultureId = :cultureId")
    BigDecimal calculerQuantiteTotale(@Param("cultureId") Long cultureId);

    // Calculer la valeur totale estimée
    @Query("SELECT SUM(r.valeurEstimee) FROM Recolte r WHERE r.cultureId = :cultureId")
    BigDecimal calculerValeurTotale(@Param("cultureId") Long cultureId);

    // Trouver les dernières récoltes
    @Query("SELECT r FROM Recolte r WHERE r.cultureId = :cultureId " +
            "ORDER BY r.dateRecolte DESC")
    List<Recolte> findDernieresRecoltes(@Param("cultureId") Long cultureId);

    // Calculer le rendement moyen
    @Query("SELECT AVG(r.rendementParHectare) FROM Recolte r WHERE r.cultureId = :cultureId")
    BigDecimal calculerRendementMoyen(@Param("cultureId") Long cultureId);
}
