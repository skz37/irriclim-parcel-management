package com.irriclim.cultureservice.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IrrigationDTO {

    private Long id;

    @NotNull(message = "L'ID de la culture est obligatoire")
    private Long cultureId;

    @NotNull(message = "La date d'irrigation est obligatoire")
    private LocalDate dateIrrigation;

    private BigDecimal quantiteEauMm;

    private Integer dureeMinutes;

    @Pattern(regexp = "Goutte à goutte|Aspersion|Gravité|Manuel")
    private String typeIrrigation;

    private String notes;

    private LocalDateTime createdAt;
}
