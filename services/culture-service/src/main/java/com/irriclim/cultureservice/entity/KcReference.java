package com.irriclim.cultureservice.entity;

import com.irriclim.cultureservice.entity.enums.Saison;
import com.irriclim.cultureservice.entity.enums.StadePhenologique;
import com.irriclim.cultureservice.entity.enums.TypeAgrume;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "kc_reference", uniqueConstraints = {
        @UniqueConstraint(columnNames = { "type_agrume", "stade_phenologique", "saison" })
})
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class KcReference {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(name = "type_agrume", nullable = false, length = 20)
    private TypeAgrume typeAgrume;

    @Enumerated(EnumType.STRING)
    @Column(name = "stade_phenologique", nullable = false, length = 20)
    private StadePhenologique stadePhenologique;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 15)
    private Saison saison;

    @Column(name = "kc_min", nullable = false)
    private Double kcMin;

    @Column(name = "kc_max", nullable = false)
    private Double kcMax;

    @Column(name = "kc_moyen", nullable = false)
    private Double kcMoyen;

    @Column(columnDefinition = "TEXT")
    private String description;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
