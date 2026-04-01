package com.irriclim.cultureservice.repository;

import com.irriclim.cultureservice.entity.Irrigation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface IrrigationRepository extends JpaRepository<Irrigation, Long> {

    // Trouver toutes les irrigations d'une culture
    List<Irrigation> findByCultureId(Long cultureId);

    // Trouver les irrigations dans une période
    List<Irrigation> findByCultureIdAndDateIrrigationBetween(
            Long cultureId,
            LocalDate dateDebut,
            LocalDate dateFin);

    // Trouver les irrigations par type
    List<Irrigation> findByCultureIdAndTypeIrrigation(Long cultureId, String typeIrrigation);

    // Calculer la quantité totale d'eau utilisée
    @Query("SELECT SUM(i.quantiteEauMm) FROM Irrigation i WHERE i.cultureId = :cultureId")
    BigDecimal calculerQuantiteTotale(@Param("cultureId") Long cultureId);

    // Calculer la quantité d'eau sur une période
    @Query("SELECT SUM(i.quantiteEauMm) FROM Irrigation i WHERE i.cultureId = :cultureId " +
            "AND i.dateIrrigation BETWEEN :dateDebut AND :dateFin")
    BigDecimal calculerQuantitePeriode(
            @Param("cultureId") Long cultureId,
            @Param("dateDebut") LocalDate dateDebut,
            @Param("dateFin") LocalDate dateFin);

    // Trouver la dernière irrigation
    @Query("SELECT i FROM Irrigation i WHERE i.cultureId = :cultureId " +
            "ORDER BY i.dateIrrigation DESC")
    List<Irrigation> findDernieresIrrigations(@Param("cultureId") Long cultureId);
}
