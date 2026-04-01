package com.irriclim.cultureservice.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "observations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Observation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "L'ID de la culture est obligatoire")
    @Column(name = "culture_id", nullable = false)
    private Long cultureId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "culture_id", insertable = false, updatable = false)
    private Culture culture;

    @NotNull(message = "La date d'observation est obligatoire")
    @Column(name = "date_observation", nullable = false)
    private LocalDate dateObservation;

    @NotBlank(message = "Le type d'observation est obligatoire")
    @Size(max = 50)
    @Column(name = "type_observation", nullable = false, length = 50)
    private String typeObservation;

    @NotBlank(message = "La description est obligatoire")
    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "temperature_relevee", precision = 5, scale = 2)
    private BigDecimal temperatureRelevee;

    @Column(name = "humidite_sol", precision = 5, scale = 2)
    private BigDecimal humiditeSol;

    @Size(max = 50)
    @Column(name = "etat_sante", length = 50)
    private String etatSante;

    @Column(name = "photos_url", columnDefinition = "TEXT[]")
    private String[] photosUrl;

    @NotBlank(message = "Le créateur est obligatoire")
    @Column(name = "created_by", nullable = false, length = 100)
    private String createdBy;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
