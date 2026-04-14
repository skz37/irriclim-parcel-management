package com.irrigation.system.weather.client;

import lombok.Data;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClientRequestException;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;
import reactor.util.retry.Retry;

import java.time.Duration;
import java.util.List;
import java.util.concurrent.TimeoutException;

@Component
public class OpenMeteoClient {

    private final WebClient webClient;
    private final String forecastUrl;
    private final String archiveUrl;
    private final int timeoutMs;

    public OpenMeteoClient(WebClient.Builder webClientBuilder,
                          @Value("${weather.api.forecast-url}") String forecastUrl,
                          @Value("${weather.api.archive-url}") String archiveUrl,
                          @Value("${weather.api.timeout-ms}") int timeoutMs) {
        this.webClient = webClientBuilder.build();
        this.forecastUrl = forecastUrl;
        this.archiveUrl = archiveUrl;
        this.timeoutMs = timeoutMs;
    }

    public Mono<OpenMeteoResponse> getForecast(double lat, double lon, int days) {
        return webClient.get()
                .uri(forecastUrl + "?latitude={lat}&longitude={lon}&daily=temperature_2m_mean,precipitation_sum,windspeed_10m_mean&hourly=relativehumidity_2m&forecast_days={days}", lat, lon, days)
                .retrieve()
                .bodyToMono(OpenMeteoResponse.class)
                .timeout(Duration.ofMillis(timeoutMs))
                .retryWhen(Retry.backoff(2, Duration.ofMillis(500))
                        .maxBackoff(Duration.ofSeconds(2))
                        .filter(this::isRetriableNetworkError));
    }

    public Mono<OpenMeteoResponse> getArchive(double lat, double lon, String startDate, String endDate) {
        return webClient.get()
                .uri(archiveUrl + "?latitude={lat}&longitude={lon}&start_date={start}&end_date={end}&daily=temperature_2m_mean,precipitation_sum,windspeed_10m_mean&hourly=relativehumidity_2m", lat, lon, startDate, endDate)
                .retrieve()
                .bodyToMono(OpenMeteoResponse.class)
                .timeout(Duration.ofMillis(timeoutMs))
                .retryWhen(Retry.backoff(2, Duration.ofMillis(500))
                        .maxBackoff(Duration.ofSeconds(2))
                        .filter(this::isRetriableNetworkError));
    }

    private boolean isRetriableNetworkError(Throwable throwable) {
        return throwable instanceof TimeoutException
                || throwable instanceof WebClientRequestException;
    }

    @Data
    public static class OpenMeteoResponse {
        private Double latitude;
        private Double longitude;
        private DailyData daily;
        private HourlyData hourly;

        @Data
        public static class DailyData {
            private List<String> time;
            private List<Double> temperature_2m_mean;
            private List<Double> precipitation_sum;
            private List<Double> windspeed_10m_mean;
        }

        @Data
        public static class HourlyData {
            private List<String> time;
            private List<Double> relativehumidity_2m;
        }
    }
}
