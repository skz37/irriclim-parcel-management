package com.pfa.planningservice.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ConstraintsDTO {
    @JsonProperty("irrigation_efficiency")
    private Double irrigationEfficiency;
    
    @JsonProperty("min_liters_per_day")
    private Double minLitersPerDay;
    
    @JsonProperty("max_liters_per_day")
    private Double maxLitersPerDay;
}
