package com.irriclim.cultureservice.repository;

import com.irriclim.cultureservice.entity.Observation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ObservationRepository extends JpaRepository<Observation, Long> {

    // Trouver toutes les observations d'une culture
    List<Observation> findByCultureId(Long cultureId);

    // Trouver les observations par type
    List<Observation> findByCultureIdAndTypeObservation(Long cultureId, String typeObservation);

    // Trouver les observations dans une période
    List<Observation> findByCultureIdAndDateObservationBetween(
            Long cultureId,
            LocalDate dateDebut,
            LocalDate dateFin);

    // Trouver les dernières observations d'une culture
    @Query("SELECT o FROM Observation o WHERE o.cultureId = :cultureId " +
            "ORDER BY o.dateObservation DESC")
    List<Observation> findDernieresObservations(@Param("cultureId") Long cultureId);

    // Trouver les observations par état de santé
    List<Observation> findByCultureIdAndEtatSante(Long cultureId, String etatSante);
}
