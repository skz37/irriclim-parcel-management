package com.irriclim.cultureservice.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AlerteDTO {

    private Long id;

    private Long cultureId;

    @NotBlank(message = "Le type d'alerte est obligatoire")
    @Pattern(regexp = "Irrigation nécessaire|Maladie détectée|Ravageurs|Météo défavorable|Récolte proche|Autre")
    private String typeAlerte;

    @NotBlank(message = "La sévérité est obligatoire")
    @Pattern(regexp = "Info|Attention|Urgent")
    private String severite;

    @NotBlank(message = "Le message est obligatoire")
    private String message;

    private LocalDateTime dateAlerte;

    @Pattern(regexp = "Active|Résolue|Ignorée")
    private String statut;

    private LocalDateTime resolueLe;

    private String resoluePar;
}
