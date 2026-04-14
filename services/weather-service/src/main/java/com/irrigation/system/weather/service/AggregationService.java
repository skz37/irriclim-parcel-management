package com.irrigation.system.weather.service;

import com.irrigation.system.weather.client.OpenMeteoClient.OpenMeteoResponse;
import com.irrigation.system.weather.dto.DailyWeatherDTO;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AggregationService {

    public List<DailyWeatherDTO> aggregate(OpenMeteoResponse response) {
        if (response == null || response.getDaily() == null || response.getDaily().getTime() == null) {
            return List.of();
        }

        Map<String, Double> dailyHumidity = calculateDailyAverageHumidity(response.getHourly());
        List<DailyWeatherDTO> dailyWeatherList = new ArrayList<>();

        List<String> times = response.getDaily().getTime();
        int size = times.size();

        for (int i = 0; i < size; i++) {
            String date = times.get(i);
            dailyWeatherList.add(DailyWeatherDTO.builder()
                    .date(date)
                    .temperature_2m(getValueSafe(response.getDaily().getTemperature_2m_mean(), i))
                    .precipitation(getValueSafe(response.getDaily().getPrecipitation_sum(), i))
                    .windspeed_10m(getValueSafe(response.getDaily().getWindspeed_10m_mean(), i))
                    .relativehumidity_2m(dailyHumidity != null ? dailyHumidity.get(date) : null)
                    .build());
        }

        return dailyWeatherList;
    }

    private Map<String, Double> calculateDailyAverageHumidity(OpenMeteoResponse.HourlyData hourly) {
        if (hourly == null || hourly.getTime() == null || hourly.getRelativehumidity_2m() == null) {
            return Map.of();
        }

        Map<String, List<Double>> humidityByDay = new HashMap<>();
        for (int i = 0; i < hourly.getTime().size(); i++) {
            String dateTime = hourly.getTime().get(i);
            String date = dateTime.substring(0, 10); // Extract YYYY-MM-DD
            Double humidity = hourly.getRelativehumidity_2m().get(i);
            
            if (humidity != null) {
                humidityByDay.computeIfAbsent(date, k -> new ArrayList<>()).add(humidity);
            }
        }

        return humidityByDay.entrySet().stream()
                .collect(Collectors.toMap(
                        Map.Entry::getKey,
                        e -> e.getValue().stream().mapToDouble(Double::doubleValue).average().orElse(0.0)
                ));
    }

    private Double getValueSafe(List<Double> list, int index) {
        if (list != null && index < list.size()) {
            return list.get(index);
        }
        return null;
    }
}
