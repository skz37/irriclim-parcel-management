package com.irrigation.system.weather.controller;

import com.irrigation.system.weather.dto.WeatherResponseDTO;
import com.irrigation.system.weather.service.WeatherService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.anyDouble;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(WeatherController.class)
class WeatherControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private WeatherService weatherService;

    @Test
    void testGetTimeseries_Success() throws Exception {
        WeatherResponseDTO response = WeatherResponseDTO.builder()
                .latitude(34.68)
                .longitude(-1.91)
                .history(List.of())
                .forecast(List.of())
                .build();

        when(weatherService.getWeatherData(anyDouble(), anyDouble(), anyInt(), anyInt()))
                .thenReturn(response);

        mockMvc.perform(get("/api/weather/timeseries")
                        .param("lat", "34.68")
                        .param("lon", "-1.91"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.latitude").value(34.68))
                .andExpect(jsonPath("$.longitude").value(-1.91));
    }

    @Test
    void testGetTimeseries_MissingParams() throws Exception {
        mockMvc.perform(get("/api/weather/timeseries")
                        .param("lat", "34.68"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void testGetTimeseries_InvalidParams() throws Exception {
        mockMvc.perform(get("/api/weather/timeseries")
                        .param("lat", "invalid")
                        .param("lon", "-1.91"))
                .andExpect(status().isBadRequest());
    }
}
