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
public class WeatherDayDTO {
    private String date;
    
    @JsonProperty("temperature_2m")
    private Double temperature2m;
    
    @JsonProperty("relativehumidity_2m")
    private Double relativehumidity2m;
    
    private Double precipitation;
    
    @JsonProperty("windspeed_10m")
    private Double windspeed10m;
    
    private Double evapotranspiration;
    
    @JsonProperty("vpd_kpa")
    private Double vpdKpa;
}
