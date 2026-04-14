package com.pfa.planningservice.service;

import com.pfa.planningservice.dto.DailyFeatureDTO;
import com.pfa.planningservice.dto.DailyWeatherDTO;
import com.pfa.planningservice.dto.CultureDTO;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class FeatureEngineeringService {

    public List<DailyFeatureDTO> buildFeatures(Map<String, Object> parcelData, CultureDTO culture, List<DailyWeatherDTO> history, List<DailyWeatherDTO> forecast) {
        List<DailyFeatureDTO> features = new ArrayList<>();
        List<DailyWeatherDTO> combined = new ArrayList<>(history);
        combined.addAll(forecast);

        // Normalize culture data
        String typeAgrume = normalizeVariety(culture.getTypeAgrume());
        String saison = normalizeString(culture.getSaison());
        String stadePheno = normalizeString(culture.getStadePhenologique());
        Double kc = culture.getKcCulture();

        // Normalize parcel data
        Double surface = getDouble(parcelData.get("surfaceHa"));
        Double densite = getDouble(parcelData.get("densiteArbresHa"));
        Double profondeur = getDouble(parcelData.get("profondeurRacinesCm"));

        // We want features for the 15 forecast days
        int historySize = history.size();
        for (int i = 0; i < forecast.size(); i++) {
            int combinedIdx = historySize + i;
            DailyWeatherDTO day = forecast.get(i);
            LocalDate date = LocalDate.parse(day.getDate());

            double temp = day.getTemperature_2m() != null ? day.getTemperature_2m() : 0.0;
            double rh = day.getRelativehumidity_2m() != null ? day.getRelativehumidity_2m() : 0.0;
            double rain = day.getPrecipitation() != null ? day.getPrecipitation() : 0.0;
            double et0 = day.getEvapotranspiration() != null ? day.getEvapotranspiration() : calculateEt0Fallback(temp, day.getWindspeed_10m(), rh);
            double wind = day.getWindspeed_10m() != null ? day.getWindspeed_10m() : 0.0;

            double vpd = calculateVpd(temp, rh);
            double rollingRain = calculateRollingRain(combined, combinedIdx);
            double deficit = Math.max(0, et0 - rain);
            double etpXkc = et0 * (kc != null ? kc : 1.0);
            int mois = date.getMonthValue();

            features.add(DailyFeatureDTO.builder()
                    .date(day.getDate())
                    .temperature2m(temp)
                    .relativeHumidity2m(rh)
                    .vpdKpa(vpd)
                    .precipitation(rain)
                    .evapotranspiration(et0)
                    .windspeed10m(wind)
                    .typeAgrume(typeAgrume)
                    .saison(saison)
                    .stadePhenologique(stadePheno)
                    .kcCulture(kc)
                    .surfaceHa(surface)
                    .densiteArbresHa(densite)
                    .profondeurRacinesCm(profondeur)
                    .pluieCumul7j(rollingRain)
                    .deficitHydrique(deficit)
                    .etpXKc(etpXkc)
                    .mois(mois)
                    .build());
        }

        return features;
    }

    private double calculateVpd(double temp, double rh) {
        double es = 0.6108 * Math.exp((17.27 * temp) / (temp + 237.3));
        double ea = es * (rh / 100.0);
        return Math.max(0, es - ea);
    }

    private double calculateRollingRain(List<DailyWeatherDTO> combined, int idx) {
        double sum = 0;
        for (int j = Math.max(0, idx - 6); j <= idx; j++) {
            Double p = combined.get(j).getPrecipitation();
            if (p != null) sum += p;
        }
        return sum;
    }

    private double calculateEt0Fallback(double temp, Double wind, double rh) {
        // Fallback matching Python: 0.05*temp + 0.30*wind + 0.80*vpd
        double vpd = calculateVpd(temp, rh);
        double w = wind != null ? wind : 0.0;
        return Math.max(0, 0.05 * temp + 0.30 * w + 0.80 * vpd);
    }

    private String normalizeVariety(String val) {
        if (val == null) return "Orange_Valencia";
        String s = val.trim().replace(" ", "_");
        // Simple capitalization check or mapping can be added here
        return s;
    }

    private String normalizeString(String val) {
        if (val == null) return "";
        return val.trim().toLowerCase();
    }

    private Double getDouble(Object o) {
        if (o instanceof Number) return ((Number) o).doubleValue();
        if (o instanceof String) {
               try { return Double.parseDouble((String) o); } catch (Exception e) {}
        }
        return null;
    }
}
