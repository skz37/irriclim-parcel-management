package com.pfa.planningservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CultureDTO {
    private Long id;
    private Long parcelleId;
    private String typeAgrume;
    private String saison;
    private String stadePhenologique;
    private Double kcCulture;
}
