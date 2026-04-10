package com.irrigation.system.weather.service;

import com.irrigation.system.weather.client.OpenMeteoClient;
import com.irrigation.system.weather.dto.WeatherResponseDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
@Slf4j
public class WeatherService {

    private final OpenMeteoClient openMeteoClient;
    private final AggregationService aggregationService;
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ISO_LOCAL_DATE;

    @Cacheable(value = "weather", key = "T(java.time.LocalDate).now().toString() + '-' + #lat + '-' + #lon + '-' + #historyDays + '-' + #forecastDays")
    public WeatherResponseDTO getWeatherData(double lat, double lon, int historyDays, int forecastDays) {
        long startTime = System.currentTimeMillis();
        log.info("Fetching weather data for lat={}, lon={}, historyDays={}, forecastDays={}", lat, lon, historyDays, forecastDays);

        try {
            // Fetch forecast data
            Mono<OpenMeteoClient.OpenMeteoResponse> forecastMono = openMeteoClient.getForecast(lat, lon, forecastDays)
                    .doOnError(e -> log.error("Error fetching forecast: {}", e.getMessage()))
                    .onErrorMap(e -> new org.springframework.web.server.ResponseStatusException(
                            org.springframework.http.HttpStatus.SERVICE_UNAVAILABLE,
                            "Erreur API Forecast OpenMeteo: " + (e.getMessage() != null ? e.getMessage() : e.getClass().getSimpleName()),
                            e));

            // Fetch archive data
            LocalDate today = LocalDate.now();
            LocalDate startDate = today.minusDays(historyDays);
            LocalDate endDate = today.minusDays(2); // Open-Meteo Archive has a 2-day delay
            
            Mono<OpenMeteoClient.OpenMeteoResponse> archiveMono;
            if (endDate.isBefore(startDate)) {
                log.warn("HistoryDays is too small ({}). OpenMeteo Archive has a 2-day delay. Returning empty archive data.", historyDays);
                archiveMono = Mono.just(new OpenMeteoClient.OpenMeteoResponse());
            } else {
                log.debug("Requesting archive from {} to {}", startDate, endDate);
                archiveMono = openMeteoClient.getArchive(
                        lat, lon, startDate.format(DATE_FORMATTER), endDate.format(DATE_FORMATTER))
                        .doOnError(e -> log.error("Error fetching archive: {}", e.getMessage()))
                        .onErrorMap(e -> new org.springframework.web.server.ResponseStatusException(
                                org.springframework.http.HttpStatus.SERVICE_UNAVAILABLE,
                                "Erreur API Archive OpenMeteo: " + (e.getMessage() != null ? e.getMessage() : e.getClass().getSimpleName()),
                                e));
            }

            // Combine results
            return Mono.zip(forecastMono, archiveMono)
                    .map(tuple -> {
                        log.debug("Received both forecast and archive responses in {}ms", System.currentTimeMillis() - startTime);
                         OpenMeteoClient.OpenMeteoResponse forecastResponse = tuple.getT1();
                        OpenMeteoClient.OpenMeteoResponse archiveResponse = tuple.getT2();

                        return WeatherResponseDTO.builder()
                                .latitude(lat)
                                .longitude(lon)
                                .history(aggregationService.aggregate(archiveResponse))
                                .forecast(aggregationService.aggregate(forecastResponse))
                                .build();
                    })
                    .block();
        } catch (Exception e) {
            log.error("Global error in WeatherService: {}", e.getMessage(), e);
            throw e;
        }
    }
}
