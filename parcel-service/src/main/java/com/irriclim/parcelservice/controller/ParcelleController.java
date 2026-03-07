package com.irriclim.parcelservice.controller;

import com.irriclim.parcelservice.dto.ParcelleDto;
import com.irriclim.parcelservice.service.ParcelleService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Contrôleur REST — Endpoints pour la gestion des parcelles.
 *
 * Principes SOLID :
 * S — Responsabilité unique : réception HTTP, délégation au service
 * D — Inversion de dépendance : dépend de l'interface ParcelleService
 *
 * Couplage faible :
 * - Aucune logique métier dans le contrôleur
 * - Dépend uniquement de l'interface ParcelleService
 * - Utilise des DTOs (jamais d'entités JPA exposées)
 */
@RestController
@RequestMapping("/api/parcels")
@CrossOrigin(origins = {
        "http://localhost:3000",
        "http://localhost:3001",
        "http://localhost:3004",
        "http://localhost:5173",
        "http://localhost:5174"
})
public class ParcelleController {

    private static final Logger log = LoggerFactory.getLogger(ParcelleController.class);

    private final ParcelleService parcelleService;

    public ParcelleController(ParcelleService parcelleService) {
        this.parcelleService = parcelleService;
    }

    /** GET /api/parcels — Récupérer toutes les parcelles. */
    @GetMapping
    public ResponseEntity<List<ParcelleDto>> recupererToutesParcelles() {
        log.debug("GET /api/parcels");
        return ResponseEntity.ok(parcelleService.recupererToutesParcelles());
    }

    /** GET /api/parcels/{id} — Récupérer une parcelle par id. */
    @GetMapping("/{id}")
    public ResponseEntity<ParcelleDto> recupererParcelleParId(@PathVariable Long id) {
        log.debug("GET /api/parcels/{}", id);
        return ResponseEntity.ok(parcelleService.recupererParcelleParId(id));
    }

    /** POST /api/parcels — Créer une nouvelle parcelle. */
    @PostMapping
    public ResponseEntity<ParcelleDto> creerParcelle(@Valid @RequestBody ParcelleDto dto) {
        log.debug("POST /api/parcels — {}", dto.getNom());
        return ResponseEntity.status(HttpStatus.CREATED).body(parcelleService.creerParcelle(dto));
    }

    /** PUT /api/parcels/{id} — Modifier une parcelle existante. */
    @PutMapping("/{id}")
    public ResponseEntity<ParcelleDto> modifierParcelle(
            @PathVariable Long id, @Valid @RequestBody ParcelleDto dto) {
        log.debug("PUT /api/parcels/{}", id);
        return ResponseEntity.ok(parcelleService.modifierParcelle(id, dto));
    }

    /** DELETE /api/parcels/{id} — Supprimer une parcelle. */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> supprimerParcelle(@PathVariable Long id) {
        log.debug("DELETE /api/parcels/{}", id);
        parcelleService.supprimerParcelle(id);
        return ResponseEntity.ok(Map.of(
                "message", "Parcelle supprimée avec succès",
                "id", id.toString()));
    }

    /** GET /api/parcels/statistics — Statistiques globales. */
    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> recupererStatistiques() {
        log.debug("GET /api/parcels/statistics");
        return ResponseEntity.ok(parcelleService.recupererStatistiques());
    }

    /** GET /api/parcels/search?q=terme — Recherche par nom ou adresse. */
    @GetMapping("/search")
    public ResponseEntity<List<ParcelleDto>> rechercherParcelles(@RequestParam("q") String terme) {
        log.debug("GET /api/parcels/search?q={}", terme);
        return ResponseEntity.ok(parcelleService.rechercherParcelles(terme));
    }

    /** GET /api/parcels/filter/status/{statut} — Filtrer par statut. */
    @GetMapping("/filter/status/{statut}")
    public ResponseEntity<List<ParcelleDto>> filtrerParStatut(@PathVariable String statut) {
        log.debug("GET /api/parcels/filter/status/{}", statut);
        return ResponseEntity.ok(parcelleService.filtrerParStatut(statut));
    }
}
