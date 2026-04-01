package com.irriclim.cultureservice.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "varietes_cultures", uniqueConstraints = @UniqueConstraint(columnNames = { "nom_culture",
        "nom_variete" }))
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VarieteCulture {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le nom de la culture est obligatoire")
    @Size(max = 100)
    @Column(name = "nom_culture", nullable = false, length = 100)
    private String nomCulture;

    @NotBlank(message = "Le nom de la variété est obligatoire")
    @Size(max = 100)
    @Column(name = "nom_variete", nullable = false, length = 100)
    private String nomVariete;

    @Column(name = "duree_croissance_jours")
    private Integer dureeCroissanceJours;

    @Pattern(regexp = "Élevé|Moyen|Faible")
    @Column(name = "besoins_eau_defaut", length = 20)
    private String besoinsEauDefaut;

    @Column(name = "temperature_min", precision = 5, scale = 2)
    private BigDecimal temperatureMin;

    @Column(name = "temperature_max", precision = 5, scale = 2)
    private BigDecimal temperatureMax;

    @Size(max = 50)
    @Column(name = "temperature_optimale", length = 50)
    private String temperatureOptimale;

    @Column(columnDefinition = "TEXT")
    private String description;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
