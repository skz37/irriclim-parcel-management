package com.irriclim.cultureservice.controller;

import com.irriclim.cultureservice.dto.CultureCreateDTO;
import com.irriclim.cultureservice.dto.CultureDTO;
import com.irriclim.cultureservice.entity.Culture;
import com.irriclim.cultureservice.mapper.CultureMapper;
import com.irriclim.cultureservice.service.CultureService;
import com.irriclim.cultureservice.util.JwtUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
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

    // GET /api/cultures - Lister toutes les cultures de l'utilisateur
    @GetMapping
    public ResponseEntity<List<CultureDTO>> getAllCultures(@RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.info("GET /api/cultures - Lister toutes les cultures pour : {}", userId);
        List<CultureDTO> cultures = cultureService.getAllCultures(userId).stream()
                .map(cultureMapper::toDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(cultures);
    }

    // GET /api/cultures/count - Compter les cultures de l'utilisateur
    @GetMapping("/count")
    public ResponseEntity<Long> countCultures(@RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.info("GET /api/cultures/count for : {}", userId);
        return ResponseEntity.ok(cultureService.countCultures(userId));
    }

    // GET /api/cultures/parcel/{parcelId} - Cultures d'une parcelle pour un utilisateur
    @GetMapping("/parcel/{parcelId}")
    public ResponseEntity<List<CultureDTO>> getCulturesByParcelId(@PathVariable Long parcelId, 
                                                                @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.info("GET /api/cultures/parcel/{} for : {}", parcelId, userId);
        List<CultureDTO> cultures = cultureService.getCulturesByParcelleId(parcelId, userId).stream()
                .map(cultureMapper::toDTO)
                .collect(Collectors.toList());
        return ResponseEntity.ok(cultures);
    }

    // GET /api/cultures/{id} - Récupérer une culture par ID
    @GetMapping("/{id}")
    public ResponseEntity<CultureDTO> getCultureById(@PathVariable Long id, 
                                                    @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.info("GET /api/cultures/{} for : {}", id, userId);
        Culture culture = cultureService.getCultureById(id, userId);
        return ResponseEntity.ok(cultureMapper.toDTO(culture));
    }

    // POST /api/cultures - Ajouter une culture
    @PostMapping
    public ResponseEntity<CultureDTO> creerCulture(@Valid @RequestBody CultureCreateDTO cultureCreateDTO, 
                                                 @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.info("POST /api/cultures - Ajout d'une nouvelle culture pour : {}", userId);
        Culture culture = cultureMapper.toEntity(cultureCreateDTO);
        Culture saved = cultureService.creerCulture(culture, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(cultureMapper.toDTO(saved));
    }

    // PUT /api/cultures/{id} - Modifier une culture
    @PutMapping("/{id}")
    public ResponseEntity<CultureDTO> modifierCulture(
            @PathVariable Long id,
            @Valid @RequestBody CultureCreateDTO cultureDTO, 
            @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.info("PUT /api/cultures/{} for : {}", id, userId);
        Culture culture = cultureMapper.toEntity(cultureDTO);
        Culture updated = cultureService.modifierCulture(id, culture, userId);
        return ResponseEntity.ok(cultureMapper.toDTO(updated));
    }

    // DELETE /api/cultures/{id} - Supprimer une culture
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimerCulture(@PathVariable Long id, 
                                                @RequestHeader(HttpHeaders.AUTHORIZATION) String token) {
        String userId = JwtUtils.extraireEmail(token);
        log.info("DELETE /api/cultures/{} for : {}", id, userId);
        cultureService.supprimerCulture(id, userId);
        return ResponseEntity.noContent().build();
    }
}
