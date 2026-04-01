package com.irriclim.cultureservice.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "recoltes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Recolte {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "L'ID de la culture est obligatoire")
    @Column(name = "culture_id", nullable = false)
    private Long cultureId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "culture_id", insertable = false, updatable = false)
    private Culture culture;

    @NotNull(message = "La date de récolte est obligatoire")
    @Column(name = "date_recolte", nullable = false)
    private LocalDate dateRecolte;

    @Column(name = "quantite_recoltee", precision = 10, scale = 2)
    private BigDecimal quantiteRecoltee;

    @Size(max = 20)
    @Column(name = "unite_mesure", length = 20)
    @Builder.Default
    private String uniteMesure = "kg";

    @Size(max = 50)
    @Column(length = 50)
    private String qualite;

    @Column(name = "rendement_par_hectare", precision = 10, scale = 2)
    private BigDecimal rendementParHectare;

    @Size(max = 100)
    @Column(length = 100)
    private String destination;

    @Column(name = "valeur_estimee", precision = 10, scale = 2)
    private BigDecimal valeurEstimee;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
