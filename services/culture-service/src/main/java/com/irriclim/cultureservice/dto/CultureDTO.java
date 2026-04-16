package com.irriclim.cultureservice.dto;

import com.irriclim.cultureservice.entity.enums.Saison;
import com.irriclim.cultureservice.entity.enums.StadePhenologique;
import com.irriclim.cultureservice.entity.enums.TypeAgrume;
import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CultureDTO {
    private Long id;
    private Long parcelleId;
    private TypeAgrume typeAgrume;
    private Saison saison;
    private StadePhenologique stadePhenologique;
    private Double kcCulture;
    private String userId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
