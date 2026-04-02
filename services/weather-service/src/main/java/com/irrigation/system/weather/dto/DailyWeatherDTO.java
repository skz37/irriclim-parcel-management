package com.irrigation.system.weather.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DailyWeatherDTO implements Serializable {
    private String date;
    private Double temperature_2m;
    private Double relativehumidity_2m;
    private Double precipitation;
    private Double windspeed_10m;
}
