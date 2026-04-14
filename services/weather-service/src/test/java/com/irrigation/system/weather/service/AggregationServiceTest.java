package com.irrigation.system.weather.service;

import com.irrigation.system.weather.client.OpenMeteoClient.OpenMeteoResponse;
import com.irrigation.system.weather.dto.DailyWeatherDTO;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class AggregationServiceTest {

    private final AggregationService aggregationService = new AggregationService();

    @Test
    void testAggregate_Successful() {
        // Arrange
        OpenMeteoResponse response = new OpenMeteoResponse();
        
        OpenMeteoResponse.DailyData daily = new OpenMeteoResponse.DailyData();
        daily.setTime(List.of("2026-02-01"));
        daily.setTemperature_2m_mean(List.of(21.3));
        daily.setPrecipitation_sum(List.of(0.0));
        daily.setWindspeed_10m_mean(List.of(3.2));
        response.setDaily(daily);

        OpenMeteoResponse.HourlyData hourly = new OpenMeteoResponse.HourlyData();
        hourly.setTime(List.of("2026-02-01T00:00", "2026-02-01T01:00"));
        hourly.setRelativehumidity_2m(List.of(60.0, 70.0));
        response.setHourly(hourly);

        // Act
        List<DailyWeatherDTO> result = aggregationService.aggregate(response);

        // Assert
        assertEquals(1, result.size());
        assertEquals("2026-02-01", result.get(0).getDate());
        assertEquals(21.3, result.get(0).getTemperature_2m());
        assertEquals(65.0, result.get(0).getRelativehumidity_2m()); // Mean of 60 and 70
        assertEquals(0.0, result.get(0).getPrecipitation());
        assertEquals(3.2, result.get(0).getWindspeed_10m());
    }

    @Test
    void testAggregate_EmptyResponse() {
        // Act
        List<DailyWeatherDTO> result = aggregationService.aggregate(null);

        // Assert
        assertTrue(result.isEmpty());
    }
}
