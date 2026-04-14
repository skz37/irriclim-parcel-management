package com.pfa.planningservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DailyWeatherDTO {
    private String date;
    private Double temperature_2m;
    private Double relativehumidity_2m;
    private Double precipitation;
    private Double windspeed_10m;
    private Double evapotranspiration;
}
