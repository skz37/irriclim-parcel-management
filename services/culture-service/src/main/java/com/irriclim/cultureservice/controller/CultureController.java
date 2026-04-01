package com.irriclim.cultureservice.controller;

import com.irriclim.cultureservice.dto.CultureCreateDTO;
import com.irriclim.cultureservice.dto.CultureDTO;
import com.irriclim.cultureservice.entity.Culture;
import com.irriclim.cultureservice.mapper.CultureMapper;
import com.irriclim.cultureservice.service.CultureService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/cultures")
@RequiredArgsConstructor
@Slf4j
public class CultureController {

    private final CultureService cultureService;
    private final CultureMapper cultureMapper;

    // GET /api/cultures - Lister toutes les cultures
    @GetMapping
    public ResponseEntity<List<CultureDTO>> getAllCultures() {
        log.info("GET /api/cultures - Lister toutes les cultures");
        List<CultureDTO> cultures = cultureService.getAllCultures().stream()
                .map(cultureMapper::toDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(cultures);
    }

    // GET /api/cultures/{id} - Récupérer une culture par ID
    @GetMapping("/{id}")
    public ResponseEntity<CultureDTO> getCultureById(@PathVariable Long id) {
        log.info("GET /api/cultures/{}", id);
        Culture culture = cultureService.getCultureById(id);
        return ResponseEntity.ok(cultureMapper.toDTO(culture));
    }

    // GET /api/cultures/parcel/{parcelId} - Cultures d'une parcelle
    @GetMapping("/parcel/{parcelId}")
    public ResponseEntity<List<CultureDTO>> getCulturesByParcelId(@PathVariable Long parcelId) {
        log.info("GET /api/cultures/parcel/{}", parcelId);
        List<CultureDTO> cultures = cultureService.getCulturesByParcelleId(parcelId).stream()
                .map(cultureMapper::toDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(cultures);
    }

    // POST /api/cultures - Ajouter une culture
    @PostMapping
    public ResponseEntity<CultureDTO> creerCulture(@Valid @RequestBody CultureCreateDTO cultureCreateDTO) {
        log.info("POST /api/cultures - Ajout d'une nouvelle culture");
        Culture culture = cultureMapper.toEntity(cultureCreateDTO);
        Culture saved = cultureService.creerCulture(culture);
        return ResponseEntity.status(HttpStatus.CREATED).body(cultureMapper.toDTO(saved));
    }

    // PUT /api/cultures/{id} - Modifier une culture
    @PutMapping("/{id}")
    public ResponseEntity<CultureDTO> modifierCulture(
            @PathVariable Long id,
            @Valid @RequestBody CultureCreateDTO cultureDTO) {
        log.info("PUT /api/cultures/{}", id);
        Culture culture = cultureMapper.toEntity(cultureDTO);
        Culture updated = cultureService.modifierCulture(id, culture);
        return ResponseEntity.ok(cultureMapper.toDTO(updated));
    }

    // DELETE /api/cultures/{id} - Supprimer une culture
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimerCulture(@PathVariable Long id) {
        log.info("DELETE /api/cultures/{}", id);
        cultureService.supprimerCulture(id);
        return ResponseEntity.noContent().build();
    }
}
