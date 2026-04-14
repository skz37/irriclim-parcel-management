package com.pfa.planningservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "plan_irrigation")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class PlanIrrigation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "parcelle_id")
    private Long parcelleId;

    @Column(name = "cree_le")
    private LocalDateTime creeLe;

    @Column(name = "total_eau_litres")
    private Double totalEauLitres;

    @OneToMany(mappedBy = "planIrrigation", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProgrammeIrrigation> programmes;
}
