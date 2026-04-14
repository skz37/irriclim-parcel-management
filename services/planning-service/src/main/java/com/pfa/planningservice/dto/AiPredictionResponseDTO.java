package com.pfa.planningservice.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class AiPredictionResponseDTO {
    private String model;
    
    @JsonProperty("predictions_15d")
    private List<PredictionJour> predictions;

    @Data
    public static class PredictionJour {
        private String date; // Using String to handle format before parsing if needed, but LocalDate works if ISO
        
        @JsonProperty("eau_necessaire_litres")
        private Double eauLitre;
    }
}
