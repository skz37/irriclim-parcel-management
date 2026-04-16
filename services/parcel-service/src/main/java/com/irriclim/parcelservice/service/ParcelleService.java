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

    List<ParcelleDto> recupererToutesParcelles(String userId);

    ParcelleDto recupererParcelleParId(Long id, String userId);

    ParcelleDto creerParcelle(ParcelleDto dto, String userId);

    ParcelleDto modifierParcelle(Long id, ParcelleDto dto, String userId);

    void supprimerParcelle(Long id, String userId);

    Map<String, Object> recupererStatistiques(String userId);

    List<ParcelleDto> rechercherParcelles(String terme, String userId);

    List<ParcelleDto> filtrerParStatut(String statut, String userId);

    List<ParcelleDto> recupererParcellesRecentes(String userId);
}
