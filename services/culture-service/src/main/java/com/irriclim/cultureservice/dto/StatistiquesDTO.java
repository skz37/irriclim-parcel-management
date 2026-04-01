package com.irriclim.cultureservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StatistiquesDTO {

    private Long totalCultures;
    private Long culturesActives;
    private Long culturesPlanifiees;
    private Long culturesRecoltees;
    private Long culturesProbleme;
    private Double surfaceTotale;
    private Double surfaceActive;
    private Long nombreAlertes;
}
