package com.pfa.planningservice.client;

import com.pfa.planningservice.dto.WeatherResponseDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@FeignClient(name = "api-gateway-weather", url = "${kong.gateway.url:http://localhost:8000}/api/weather")
public interface WeatherServiceClient {
    
    @GetMapping("/timeseries")
    WeatherResponseDTO getWeatherData(
            @RequestParam("lat") Double lat,
            @RequestParam("lon") Double lon,
            @RequestParam("historyDays") Integer historyDays,
            @RequestParam("forecastDays") Integer forecastDays);
}
