package com.irriclim.cultureservice.controller;

import com.irriclim.cultureservice.dto.ObservationDTO;
import com.irriclim.cultureservice.entity.Observation;
import com.irriclim.cultureservice.service.ObservationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/observations")
@RequiredArgsConstructor
@Slf4j
public class ObservationController {

    private final ObservationService observationService;

    // Créer une nouvelle observation
    @PostMapping
    public ResponseEntity<ObservationDTO> creerObservation(@Valid @RequestBody ObservationDTO observationDTO) {
        log.info("POST /api/observations - Création d'une nouvelle observation");
        Observation observation = toEntity(observationDTO);
        Observation observationSaved = observationService.creerObservation(observation);
        return ResponseEntity.status(HttpStatus.CREATED).body(toDTO(observationSaved));
    }

    // Récupérer toutes les observations d'une culture
    @GetMapping("/culture/{cultureId}")
    public ResponseEntity<List<ObservationDTO>> getObservationsByCulture(@PathVariable Long cultureId) {
        log.info("GET /api/observations/culture/{}", cultureId);
        List<Observation> observations = observationService.getObservationsByCultureId(cultureId);
        List<ObservationDTO> dtos = observations.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Récupérer une observation par ID
    @GetMapping("/{id}")
    public ResponseEntity<ObservationDTO> getObservationById(@PathVariable Long id) {
        log.info("GET /api/observations/{}", id);
        return observationService.getObservationById(id)
                .map(observation -> ResponseEntity.ok(toDTO(observation)))
                .orElse(ResponseEntity.notFound().build());
    }

    // Récupérer les observations par type
    @GetMapping("/culture/{cultureId}/type/{type}")
    public ResponseEntity<List<ObservationDTO>> getObservationsByType(
            @PathVariable Long cultureId,
            @PathVariable String type) {
        log.info("GET /api/observations/culture/{}/type/{}", cultureId, type);
        List<Observation> observations = observationService.getObservationsByType(cultureId, type);
        List<ObservationDTO> dtos = observations.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Récupérer les observations dans une période
    @GetMapping("/culture/{cultureId}/periode")
    public ResponseEntity<List<ObservationDTO>> getObservationsPeriode(
            @PathVariable Long cultureId,
            @RequestParam LocalDate dateDebut,
            @RequestParam LocalDate dateFin) {
        log.info("GET /api/observations/culture/{}/periode?dateDebut={}&dateFin={}", cultureId, dateDebut, dateFin);
        List<Observation> observations = observationService.getObservationsPeriode(cultureId, dateDebut, dateFin);
        List<ObservationDTO> dtos = observations.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Mettre à jour une observation
    @PutMapping("/{id}")
    public ResponseEntity<ObservationDTO> mettreAJourObservation(
            @PathVariable Long id,
            @Valid @RequestBody ObservationDTO observationDTO) {
        log.info("PUT /api/observations/{}", id);
        Observation observation = toEntity(observationDTO);
        Observation observationUpdated = observationService.mettreAJourObservation(id, observation);
        return ResponseEntity.ok(toDTO(observationUpdated));
    }

    // Supprimer une observation
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimerObservation(@PathVariable Long id) {
        log.info("DELETE /api/observations/{}", id);
        observationService.supprimerObservation(id);
        return ResponseEntity.noContent().build();
    }

    // Mappers simples
    private ObservationDTO toDTO(Observation observation) {
        return ObservationDTO.builder()
                .id(observation.getId())
                .cultureId(observation.getCultureId())
                .dateObservation(observation.getDateObservation())
                .typeObservation(observation.getTypeObservation())
                .description(observation.getDescription())
                .temperatureRelevee(observation.getTemperatureRelevee())
                .humiditeSol(observation.getHumiditeSol())
                .etatSante(observation.getEtatSante())
                .photosUrl(observation.getPhotosUrl())
                .createdBy(observation.getCreatedBy())
                .createdAt(observation.getCreatedAt())
                .build();
    }

    private Observation toEntity(ObservationDTO dto) {
        return Observation.builder()
                .id(dto.getId())
                .cultureId(dto.getCultureId())
                .dateObservation(dto.getDateObservation())
                .typeObservation(dto.getTypeObservation())
                .description(dto.getDescription())
                .temperatureRelevee(dto.getTemperatureRelevee())
                .humiditeSol(dto.getHumiditeSol())
                .etatSante(dto.getEtatSante())
                .photosUrl(dto.getPhotosUrl())
                .createdBy(dto.getCreatedBy())
                .build();
    }
}
