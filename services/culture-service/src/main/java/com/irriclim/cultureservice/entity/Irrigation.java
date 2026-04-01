package com.irriclim.cultureservice.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "irrigations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Irrigation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "L'ID de la culture est obligatoire")
    @Column(name = "culture_id", nullable = false)
    private Long cultureId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "culture_id", insertable = false, updatable = false)
    private Culture culture;

    @NotNull(message = "La date d'irrigation est obligatoire")
    @Column(name = "date_irrigation", nullable = false)
    private LocalDate dateIrrigation;

    @Column(name = "quantite_eau_mm", precision = 10, scale = 2)
    private BigDecimal quantiteEauMm;

    @Column(name = "duree_minutes")
    private Integer dureeMinutes;

    @Pattern(regexp = "Goutte à goutte|Aspersion|Gravité|Manuel")
    @Column(name = "type_irrigation", length = 50)
    private String typeIrrigation;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
