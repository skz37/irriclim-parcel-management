package com.pfa.planningservice.controller;

import com.pfa.planningservice.dto.IrrigationPlanResponseDTO;
import com.pfa.planningservice.dto.IrrigationPlanHistoryDTO;
import com.pfa.planningservice.service.PlanningService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/irrigation")
@RequiredArgsConstructor
public class PlanningController {

    private final PlanningService planningService;

    @PostMapping("/plan/{parcelleId}")
    public ResponseEntity<IrrigationPlanResponseDTO> genererPlanning(
            @PathVariable Long parcelleId,
            @RequestHeader(org.springframework.http.HttpHeaders.AUTHORIZATION) String token) {
        IrrigationPlanResponseDTO response = planningService.genererPlanning(parcelleId, token);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/history")
    public ResponseEntity<List<IrrigationPlanHistoryDTO>> consulterHistorique(
            @RequestParam(required = false) Long parcelleId,
            @RequestHeader(org.springframework.http.HttpHeaders.AUTHORIZATION) String token) {
        return ResponseEntity.ok(planningService.consulterHistorique(parcelleId, token));
    }
}
