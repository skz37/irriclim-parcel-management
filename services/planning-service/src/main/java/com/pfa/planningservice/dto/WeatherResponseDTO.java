package com.pfa.planningservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WeatherResponseDTO {
    private Double latitude;
    private Double longitude;
    private List<DailyWeatherDTO> history;
    private List<DailyWeatherDTO> forecast;
}
