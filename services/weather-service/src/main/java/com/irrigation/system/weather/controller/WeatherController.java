package com.irrigation.system.weather.controller;

import com.irrigation.system.weather.dto.WeatherResponseDTO;
import com.irrigation.system.weather.service.WeatherService;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/weather")
@RequiredArgsConstructor
@Validated
@Slf4j
public class WeatherController {

    private final WeatherService weatherService;

    @GetMapping("/timeseries")
    public WeatherResponseDTO getTimeseries(
            @RequestParam @NotNull Double lat,
            @RequestParam @NotNull Double lon,
            @RequestParam(defaultValue = "30") @Min(1) @Max(365) Integer historyDays,
            @RequestParam(defaultValue = "15") @Min(1) @Max(16) Integer forecastDays) {
        
        log.info("Received request for timeseries: lat={}, lon={}, historyDays={}, forecastDays={}", 
                lat, lon, historyDays, forecastDays);
        
        return weatherService.getWeatherData(lat, lon, historyDays, forecastDays);
    }
}
