package com.irriclim.cultureservice.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "emplacements")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Emplacement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le nom de l'emplacement est obligatoire")
    @Size(max = 100)
    @Column(nullable = false, unique = true, length = 100)
    private String nom;

    @Pattern(regexp = "Parcelle|Serre|Champ")
    @Column(name = "type_emplacement", length = 50)
    private String typeEmplacement;

    @Column(name = "surface_totale_hectares", precision = 10, scale = 2)
    private BigDecimal surfaceTotaleHectares;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "coordonnees_gps", columnDefinition = "POINT")
    private String coordonneesGps;

    @NotBlank(message = "L'ID utilisateur est obligatoire")
    @Column(name = "user_id", nullable = false, length = 100)
    private String userId;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
