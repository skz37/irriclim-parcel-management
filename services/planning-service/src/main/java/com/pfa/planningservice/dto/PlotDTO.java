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
public class PlotDTO {
    @JsonProperty("type_agrume")
    private String typeAgrume;
    
    private String saison;
    
    @JsonProperty("stade_phenologique")
    private String stadePhenologique;
    
    @JsonProperty("kc_culture")
    private Double kcCulture;
    
    @JsonProperty("surface_ha")
    private Double surfaceHa;
    
    @JsonProperty("densite_arbres_ha")
    private Double densiteArbresHa;
    
    @JsonProperty("profondeur_racines_cm")
    private Double profondeurRacinesCm;
}
