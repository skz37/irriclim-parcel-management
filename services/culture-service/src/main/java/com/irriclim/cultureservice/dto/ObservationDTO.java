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
public class ObservationDTO {

    private Long id;

    @NotNull(message = "L'ID de la culture est obligatoire")
    private Long cultureId;

    @NotNull(message = "La date d'observation est obligatoire")
    private LocalDate dateObservation;

    @NotBlank(message = "Le type d'observation est obligatoire")
    @Size(max = 50)
    private String typeObservation;

    @NotBlank(message = "La description est obligatoire")
    private String description;

    private BigDecimal temperatureRelevee;

    private BigDecimal humiditeSol;

    @Size(max = 50)
    private String etatSante;

    private String[] photosUrl;

    @NotBlank(message = "Le créateur est obligatoire")
    private String createdBy;

    private LocalDateTime createdAt;
}
