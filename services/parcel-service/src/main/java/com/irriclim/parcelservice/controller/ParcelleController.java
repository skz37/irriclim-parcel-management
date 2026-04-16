package com.irriclim.parcelservice.controller;

import com.irriclim.parcelservice.dto.ParcelleDto;
import com.irriclim.parcelservice.service.ParcelleService;
import com.irriclim.parcelservice.util.JwtUtils;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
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

    @GetMapping
    public ResponseEntity<List<ParcelleDto>> recupererToutesParcelles(@RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.debug("GET /api/parcels for user: {}", userId);
        return ResponseEntity.ok(parcelleService.recupererToutesParcelles(userId));
    }

    /** GET /api/parcels/statistics — Statistiques globales. */
    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> recupererStatistiques(@RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.debug("GET /api/parcels/statistics for user: {}", userId);
        return ResponseEntity.ok(parcelleService.recupererStatistiques(userId));
    }

    /** GET /api/parcels/recent — Récupérer les 3 dernières parcelles. */
    @GetMapping("/recent")
    public ResponseEntity<List<ParcelleDto>> recupererParcellesRecentes(@RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.debug("GET /api/parcels/recent for user: {}", userId);
        return ResponseEntity.ok(parcelleService.recupererParcellesRecentes(userId));
    }

    /** POST /api/parcels — Créer une nouvelle parcelle. */
    @PostMapping
    public ResponseEntity<ParcelleDto> creerParcelle(@Valid @RequestBody ParcelleDto dto, 
                                                   @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.debug("POST /api/parcels for user: {} — {}", userId, dto.getNom());
        return ResponseEntity.status(HttpStatus.CREATED).body(parcelleService.creerParcelle(dto, userId));
    }

    /** GET /api/parcels/search?q=terme — Recherche par nom ou adresse. */
    @GetMapping("/search")
    public ResponseEntity<List<ParcelleDto>> rechercherParcelles(@RequestParam("q") String terme, 
                                                               @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.debug("GET /api/parcels/search?q={} for user: {}", terme, userId);
        return ResponseEntity.ok(parcelleService.rechercherParcelles(terme, userId));
    }

    /** GET /api/parcels/filter/status/{statut} — Filtrer par statut. */
    @GetMapping("/filter/status/{statut}")
    public ResponseEntity<List<ParcelleDto>> filtrerParStatut(@PathVariable String statut, 
                                                            @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.debug("GET /api/parcels/filter/status/{} for user: {}", statut, userId);
        return ResponseEntity.ok(parcelleService.filtrerParStatut(statut, userId));
    }

    /** GET /api/parcels/{id} — Récupérer une parcelle par id. */
    @GetMapping("/{id}")
    public ResponseEntity<ParcelleDto> recupererParcelleParId(@PathVariable Long id, 
                                                            @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.debug("GET /api/parcels/{} for user: {}", id, userId);
        return ResponseEntity.ok(parcelleService.recupererParcelleParId(id, userId));
    }

    /** PUT /api/parcels/{id} — Modifier une parcelle existante. */
    @PutMapping("/{id}")
    public ResponseEntity<ParcelleDto> modifierParcelle(
            @PathVariable Long id, @Valid @RequestBody ParcelleDto dto, 
            @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.debug("PUT /api/parcels/{} for user: {}", id, userId);
        return ResponseEntity.ok(parcelleService.modifierParcelle(id, dto, userId));
    }

    /** DELETE /api/parcels/{id} — Supprimer une parcelle. */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> supprimerParcelle(@PathVariable Long id, 
                                                               @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.debug("DELETE /api/parcels/{} for user: {}", id, userId);
        parcelleService.supprimerParcelle(id, userId);
        return ResponseEntity.ok(Map.of(
                "message", "Parcelle supprimée avec succès",
                "id", id.toString()));
    }
}
