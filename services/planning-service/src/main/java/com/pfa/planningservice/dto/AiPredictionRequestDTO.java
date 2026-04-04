package com.pfa.planningservice.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AiPredictionRequestDTO {
    
    private List<DailyFeatureDTO> features;
    
    private ConstraintsDTO constraints;
    
    private boolean debug;
}
