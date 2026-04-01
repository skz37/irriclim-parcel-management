package com.irriclim.cultureservice.repository;

import com.irriclim.cultureservice.entity.Alerte;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlerteRepository extends JpaRepository<Alerte, Long> {

    // Trouver toutes les alertes d'une culture
    List<Alerte> findByCultureId(Long cultureId);

    // Trouver les alertes actives
    List<Alerte> findByStatut(String statut);

    // Trouver les alertes actives d'une culture
    List<Alerte> findByCultureIdAndStatut(Long cultureId, String statut);

    // Trouver les alertes par sévérité
    List<Alerte> findBySeverite(String severite);

    // Trouver les alertes actives par sévérité
    List<Alerte> findByStatutAndSeverite(String statut, String severite);

    // Trouver les alertes par type
    List<Alerte> findByCultureIdAndTypeAlerte(Long cultureId, String typeAlerte);

    // Trouver toutes les alertes actives urgentes
    @Query("SELECT a FROM Alerte a WHERE a.statut = 'Active' AND a.severite = 'Urgent' " +
            "ORDER BY a.dateAlerte DESC")
    List<Alerte> findAlertesUrgentes();

    // Compter les alertes actives pour une culture
    @Query("SELECT COUNT(a) FROM Alerte a WHERE a.cultureId = :cultureId AND a.statut = 'Active'")
    Long compterAlertesActives(@Param("cultureId") Long cultureId);

    // Trouver les dernières alertes
    @Query("SELECT a FROM Alerte a WHERE a.cultureId = :cultureId " +
            "ORDER BY a.dateAlerte DESC")
    List<Alerte> findDernieresAlertes(@Param("cultureId") Long cultureId);
}
