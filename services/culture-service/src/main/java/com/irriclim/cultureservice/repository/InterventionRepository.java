package com.irriclim.cultureservice.repository;

import com.irriclim.cultureservice.entity.Intervention;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface InterventionRepository extends JpaRepository<Intervention, Long> {

    // Trouver toutes les interventions d'une culture
    List<Intervention> findByCultureId(Long cultureId);

    // Trouver les interventions par type
    List<Intervention> findByCultureIdAndTypeIntervention(Long cultureId, String typeIntervention);

    // Trouver les interventions dans une période
    List<Intervention> findByCultureIdAndDateInterventionBetween(
            Long cultureId,
            LocalDate dateDebut,
            LocalDate dateFin);

    // Calculer le coût total des interventions
    @Query("SELECT SUM(i.cout) FROM Intervention i WHERE i.cultureId = :cultureId")
    BigDecimal calculerCoutTotal(@Param("cultureId") Long cultureId);

    // Calculer le coût par type d'intervention
    @Query("SELECT i.typeIntervention, SUM(i.cout) FROM Intervention i " +
            "WHERE i.cultureId = :cultureId GROUP BY i.typeIntervention")
    List<Object[]> calculerCoutParType(@Param("cultureId") Long cultureId);

    // Trouver les dernières interventions
    @Query("SELECT i FROM Intervention i WHERE i.cultureId = :cultureId " +
            "ORDER BY i.dateIntervention DESC")
    List<Intervention> findDernieresInterventions(@Param("cultureId") Long cultureId);
}
