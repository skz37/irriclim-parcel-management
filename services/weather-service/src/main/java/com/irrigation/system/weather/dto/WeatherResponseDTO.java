package com.irrigation.system.weather.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WeatherResponseDTO implements Serializable {
    private Double latitude;
    private Double longitude;
    private List<DailyWeatherDTO> history;
    private List<DailyWeatherDTO> forecast;
}
