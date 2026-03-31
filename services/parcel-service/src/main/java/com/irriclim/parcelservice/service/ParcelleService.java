package com.irriclim.parcelservice.service;

import com.irriclim.parcelservice.dto.ParcelleDto;

import java.util.List;
import java.util.Map;

/**
 * Interface Service — Contrat pour la gestion des parcelles.
 *
 * Principes SOLID :
 * D — Inversion de dépendance : le Controller dépend de cette interface, pas de
 * l'implémentation
 * I — Ségrégation d'interface : méthodes spécifiques et nommées en français
 * O — Ouvert à l'extension : peut avoir plusieurs implémentations
 */
public interface ParcelleService {

    /**
     * Récupère toutes les parcelles.
     */
    List<ParcelleDto> recupererToutesParcelles();

    /**
     * Récupère une parcelle par son identifiant.
     */
    ParcelleDto recupererParcelleParId(Long id);

    /**
     * Crée une nouvelle parcelle.
     */
    ParcelleDto creerParcelle(ParcelleDto dto);

    /**
     * Met à jour une parcelle existante.
     */
    ParcelleDto modifierParcelle(Long id, ParcelleDto dto);

    /**
     * Supprime une parcelle par son identifiant.
     */
    void supprimerParcelle(Long id);

    /**
     * Récupère les statistiques globales des parcelles.
     */
    Map<String, Object> recupererStatistiques();

    /**
     * Recherche les parcelles par nom ou adresse.
     */
    List<ParcelleDto> rechercherParcelles(String terme);

    /**
     * Filtre les parcelles par statut.
     */
    List<ParcelleDto> filtrerParStatut(String statut);
}
