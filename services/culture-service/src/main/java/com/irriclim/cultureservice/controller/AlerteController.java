package com.irriclim.cultureservice.controller;

import com.irriclim.cultureservice.dto.AlerteDTO;
import com.irriclim.cultureservice.entity.Alerte;
import com.irriclim.cultureservice.service.AlerteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/alertes")
@RequiredArgsConstructor
@Slf4j
public class AlerteController {

    private final AlerteService alerteService;

    // Créer une nouvelle alerte
    @PostMapping
    public ResponseEntity<AlerteDTO> creerAlerte(@Valid @RequestBody AlerteDTO alerteDTO) {
        log.info("POST /api/alertes - Création d'une nouvelle alerte");
        Alerte alerte = toEntity(alerteDTO);
        Alerte alerteSaved = alerteService.creerAlerte(alerte);
        return ResponseEntity.status(HttpStatus.CREATED).body(toDTO(alerteSaved));
    }

    // Récupérer toutes les alertes d'une culture
    @GetMapping("/culture/{cultureId}")
    public ResponseEntity<List<AlerteDTO>> getAlertesByCulture(@PathVariable Long cultureId) {
        log.info("GET /api/alertes/culture/{}", cultureId);
        List<Alerte> alertes = alerteService.getAlertesByCultureId(cultureId);
        List<AlerteDTO> dtos = alertes.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Récupérer une alerte par ID
    @GetMapping("/{id}")
    public ResponseEntity<AlerteDTO> getAlerteById(@PathVariable Long id) {
        log.info("GET /api/alertes/{}", id);
        return alerteService.getAlerteById(id)
                .map(alerte -> ResponseEntity.ok(toDTO(alerte)))
                .orElse(ResponseEntity.notFound().build());
    }

    // Récupérer toutes les alertes actives
    @GetMapping("/actives")
    public ResponseEntity<List<AlerteDTO>> getAlertesActives() {
        log.info("GET /api/alertes/actives");
        List<Alerte> alertes = alerteService.getAlertesActives();
        List<AlerteDTO> dtos = alertes.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Récupérer les alertes actives d'une culture
    @GetMapping("/culture/{cultureId}/actives")
    public ResponseEntity<List<AlerteDTO>> getAlertesActivesByCulture(@PathVariable Long cultureId) {
        log.info("GET /api/alertes/culture/{}/actives", cultureId);
        List<Alerte> alertes = alerteService.getAlertesActivesByCulture(cultureId);
        List<AlerteDTO> dtos = alertes.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Récupérer les alertes urgentes
    @GetMapping("/urgentes")
    public ResponseEntity<List<AlerteDTO>> getAlertesUrgentes() {
        log.info("GET /api/alertes/urgentes");
        List<Alerte> alertes = alerteService.getAlertesUrgentes();
        List<AlerteDTO> dtos = alertes.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Compter les alertes actives pour une culture
    @GetMapping("/culture/{cultureId}/count")
    public ResponseEntity<Long> compterAlertesActives(@PathVariable Long cultureId) {
        log.info("GET /api/alertes/culture/{}/count", cultureId);
        Long count = alerteService.compterAlertesActives(cultureId);
        return ResponseEntity.ok(count);
    }

    // Résoudre une alerte
    @PatchMapping("/{id}/resoudre")
    public ResponseEntity<AlerteDTO> resoudreAlerte(
            @PathVariable Long id,
            @RequestParam String resoluePar) {
        log.info("PATCH /api/alertes/{}/resoudre?resoluePar={}", id, resoluePar);
        Alerte alerte = alerteService.resoudreAlerte(id, resoluePar);
        return ResponseEntity.ok(toDTO(alerte));
    }

    // Ignorer une alerte
    @PatchMapping("/{id}/ignorer")
    public ResponseEntity<AlerteDTO> ignorerAlerte(
            @PathVariable Long id,
            @RequestParam String resoluePar) {
        log.info("PATCH /api/alertes/{}/ignorer?resoluePar={}", id, resoluePar);
        Alerte alerte = alerteService.ignorerAlerte(id, resoluePar);
        return ResponseEntity.ok(toDTO(alerte));
    }

    // Supprimer une alerte
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimerAlerte(@PathVariable Long id) {
        log.info("DELETE /api/alertes/{}", id);
        alerteService.supprimerAlerte(id);
        return ResponseEntity.noContent().build();
    }

    // Mappers simples
    private AlerteDTO toDTO(Alerte alerte) {
        return AlerteDTO.builder()
                .id(alerte.getId())
                .cultureId(alerte.getCultureId())
                .typeAlerte(alerte.getTypeAlerte())
                .severite(alerte.getSeverite())
                .message(alerte.getMessage())
                .dateAlerte(alerte.getDateAlerte())
                .statut(alerte.getStatut())
                .resolueLe(alerte.getResolueLe())
                .resoluePar(alerte.getResoluePar())
                .build();
    }

    private Alerte toEntity(AlerteDTO dto) {
        return Alerte.builder()
                .id(dto.getId())
                .cultureId(dto.getCultureId())
                .typeAlerte(dto.getTypeAlerte())
                .severite(dto.getSeverite())
                .message(dto.getMessage())
                .statut(dto.getStatut())
                .build();
    }
}
