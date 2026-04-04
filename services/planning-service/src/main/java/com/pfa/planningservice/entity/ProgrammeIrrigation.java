package com.pfa.planningservice.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "programme_irrigation")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ProgrammeIrrigation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "plan_irrigation_id")
    private PlanIrrigation planIrrigation;

    @Column(name = "date_irrigation")
    private LocalDate dateIrrigation;

    @Column(name = "eau_litres")
    private Double eauLitres;
}
