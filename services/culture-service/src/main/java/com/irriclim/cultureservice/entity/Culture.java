package com.irriclim.cultureservice.entity;

import com.irriclim.cultureservice.entity.enums.Saison;
import com.irriclim.cultureservice.entity.enums.StadePhenologique;
import com.irriclim.cultureservice.entity.enums.TypeAgrume;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "cultures")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Culture {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Référence à la parcelle (du service Parcelle - pas de FK car autre
    // microservice)
    @NotNull(message = "L'ID de la parcelle est obligatoire")
    @Column(name = "parcelle_id", nullable = false)
    private Long parcelleId;

    // Paramètres agronomiques pour le ML
    @NotNull(message = "Le type d'agrume est obligatoire")
    @Enumerated(EnumType.STRING)
    @Column(name = "type_agrume", nullable = false, length = 20)
    private TypeAgrume typeAgrume;

    @NotNull(message = "La saison est obligatoire")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 15)
    private Saison saison;

    @NotNull(message = "Le stade phénologique est obligatoire")
    @Enumerated(EnumType.STRING)
    @Column(name = "stade_phenologique", nullable = false, length = 20)
    private StadePhenologique stadePhenologique;

    @NotNull(message = "Le coefficient cultural (Kc) est obligatoire")
    @DecimalMin(value = "0.0", message = "Le Kc doit être >= 0.0")
    @DecimalMax(value = "1.2", message = "Le Kc doit être <= 1.2")
    @Column(name = "kc_culture", nullable = false)
    private Double kcCulture;

    @Column(name = "user_id", nullable = false)
    private String userId;

    // Métadonnées
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
