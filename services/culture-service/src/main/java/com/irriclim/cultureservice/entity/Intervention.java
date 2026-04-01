package com.irriclim.cultureservice.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "interventions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Intervention {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "L'ID de la culture est obligatoire")
    @Column(name = "culture_id", nullable = false)
    private Long cultureId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "culture_id", insertable = false, updatable = false)
    private Culture culture;

    @NotNull(message = "La date d'intervention est obligatoire")
    @Column(name = "date_intervention", nullable = false)
    private LocalDate dateIntervention;

    @NotBlank(message = "Le type d'intervention est obligatoire")
    @Pattern(regexp = "Fertilisation|Traitement phytosanitaire|Désherbage|Taille|Autre")
    @Column(name = "type_intervention", nullable = false, length = 50)
    private String typeIntervention;

    @Size(max = 200)
    @Column(name = "produit_utilise", length = 200)
    private String produitUtilise;

    @Size(max = 100)
    @Column(length = 100)
    private String quantite;

    @Column(precision = 10, scale = 2)
    private BigDecimal cout;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Size(max = 100)
    @Column(name = "effectue_par", length = 100)
    private String effectuePar;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
