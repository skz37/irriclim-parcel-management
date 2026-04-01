package com.irriclim.cultureservice.controller;

import com.irriclim.cultureservice.dto.IrrigationDTO;
import com.irriclim.cultureservice.entity.Irrigation;
import com.irriclim.cultureservice.service.IrrigationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/irrigations")
@RequiredArgsConstructor
@Slf4j
public class IrrigationController {

    private final IrrigationService irrigationService;

    // Créer une nouvelle irrigation
    @PostMapping
    public ResponseEntity<IrrigationDTO> creerIrrigation(@Valid @RequestBody IrrigationDTO irrigationDTO) {
        log.info("POST /api/irrigations - Création d'une nouvelle irrigation");
        Irrigation irrigation = toEntity(irrigationDTO);
        Irrigation irrigationSaved = irrigationService.creerIrrigation(irrigation);
        return ResponseEntity.status(HttpStatus.CREATED).body(toDTO(irrigationSaved));
    }

    // Récupérer toutes les irrigations d'une culture
    @GetMapping("/culture/{cultureId}")
    public ResponseEntity<List<IrrigationDTO>> getIrrigationsByCulture(@PathVariable Long cultureId) {
        log.info("GET /api/irrigations/culture/{}", cultureId);
        List<Irrigation> irrigations = irrigationService.getIrrigationsByCultureId(cultureId);
        List<IrrigationDTO> dtos = irrigations.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Récupérer une irrigation par ID
    @GetMapping("/{id}")
    public ResponseEntity<IrrigationDTO> getIrrigationById(@PathVariable Long id) {
        log.info("GET /api/irrigations/{}", id);
        return irrigationService.getIrrigationById(id)
                .map(irrigation -> ResponseEntity.ok(toDTO(irrigation)))
                .orElse(ResponseEntity.notFound().build());
    }

    // Récupérer les irrigations dans une période
    @GetMapping("/culture/{cultureId}/periode")
    public ResponseEntity<List<IrrigationDTO>> getIrrigationsPeriode(
            @PathVariable Long cultureId,
            @RequestParam LocalDate dateDebut,
            @RequestParam LocalDate dateFin) {
        log.info("GET /api/irrigations/culture/{}/periode?dateDebut={}&dateFin={}", cultureId, dateDebut, dateFin);
        List<Irrigation> irrigations = irrigationService.getIrrigationsPeriode(cultureId, dateDebut, dateFin);
        List<IrrigationDTO> dtos = irrigations.stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Calculer la quantité totale d'eau
    @GetMapping("/culture/{cultureId}/quantite-totale")
    public ResponseEntity<BigDecimal> getQuantiteTotale(@PathVariable Long cultureId) {
        log.info("GET /api/irrigations/culture/{}/quantite-totale", cultureId);
        BigDecimal quantite = irrigationService.calculerQuantiteTotale(cultureId);
        return ResponseEntity.ok(quantite);
    }

    // Calculer la quantité d'eau sur une période
    @GetMapping("/culture/{cultureId}/quantite-periode")
    public ResponseEntity<BigDecimal> getQuantitePeriode(
            @PathVariable Long cultureId,
            @RequestParam LocalDate dateDebut,
            @RequestParam LocalDate dateFin) {
        log.info("GET /api/irrigations/culture/{}/quantite-periode?dateDebut={}&dateFin={}", cultureId, dateDebut,
                dateFin);
        BigDecimal quantite = irrigationService.calculerQuantitePeriode(cultureId, dateDebut, dateFin);
        return ResponseEntity.ok(quantite);
    }

    // Mettre à jour une irrigation
    @PutMapping("/{id}")
    public ResponseEntity<IrrigationDTO> mettreAJourIrrigation(
            @PathVariable Long id,
            @Valid @RequestBody IrrigationDTO irrigationDTO) {
        log.info("PUT /api/irrigations/{}", id);
        Irrigation irrigation = toEntity(irrigationDTO);
        Irrigation irrigationUpdated = irrigationService.mettreAJourIrrigation(id, irrigation);
        return ResponseEntity.ok(toDTO(irrigationUpdated));
    }

    // Supprimer une irrigation
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimerIrrigation(@PathVariable Long id) {
        log.info("DELETE /api/irrigations/{}", id);
        irrigationService.supprimerIrrigation(id);
        return ResponseEntity.noContent().build();
    }

    // Mappers simples
    private IrrigationDTO toDTO(Irrigation irrigation) {
        return IrrigationDTO.builder()
                .id(irrigation.getId())
                .cultureId(irrigation.getCultureId())
                .dateIrrigation(irrigation.getDateIrrigation())
                .quantiteEauMm(irrigation.getQuantiteEauMm())
                .dureeMinutes(irrigation.getDureeMinutes())
                .typeIrrigation(irrigation.getTypeIrrigation())
                .notes(irrigation.getNotes())
                .createdAt(irrigation.getCreatedAt())
                .build();
    }

    private Irrigation toEntity(IrrigationDTO dto) {
        return Irrigation.builder()
                .id(dto.getId())
                .cultureId(dto.getCultureId())
                .dateIrrigation(dto.getDateIrrigation())
                .quantiteEauMm(dto.getQuantiteEauMm())
                .dureeMinutes(dto.getDureeMinutes())
                .typeIrrigation(dto.getTypeIrrigation())
                .notes(dto.getNotes())
                .build();
    }
}
