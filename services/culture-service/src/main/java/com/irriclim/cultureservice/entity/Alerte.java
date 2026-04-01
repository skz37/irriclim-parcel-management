package com.irriclim.cultureservice.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "alertes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Alerte {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "culture_id")
    private Long cultureId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "culture_id", insertable = false, updatable = false)
    private Culture culture;

    @NotBlank(message = "Le type d'alerte est obligatoire")
    @Pattern(regexp = "Irrigation nécessaire|Maladie détectée|Ravageurs|Météo défavorable|Récolte proche|Autre")
    @Column(name = "type_alerte", nullable = false, length = 50)
    private String typeAlerte;

    @NotBlank(message = "La sévérité est obligatoire")
    @Pattern(regexp = "Info|Attention|Urgent")
    @Column(nullable = false, length = 20)
    private String severite;

    @NotBlank(message = "Le message est obligatoire")
    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @CreationTimestamp
    @Column(name = "date_alerte", nullable = false)
    private LocalDateTime dateAlerte;

    @Pattern(regexp = "Active|Résolue|Ignorée")
    @Column(length = 20)
    @Builder.Default
    private String statut = "Active";

    @Column(name = "resolue_le")
    private LocalDateTime resolueLe;

    @Size(max = 100)
    @Column(name = "resolue_par", length = 100)
    private String resoluePar;
}
