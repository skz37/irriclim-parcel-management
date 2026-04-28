package com.pfa.planningservice.service;

import com.pfa.planningservice.client.AiServiceClient;
import com.pfa.planningservice.client.CultureServiceClient;
import com.pfa.planningservice.client.ParcelServiceClient;
import com.pfa.planningservice.client.WeatherServiceClient;
import com.pfa.planningservice.dto.*;
import com.pfa.planningservice.entity.PlanIrrigation;
import com.pfa.planningservice.entity.ProgrammeIrrigation;
import com.pfa.planningservice.repository.PlanIrrigationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Month;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class PlanningService {

    private final AiServiceClient aiServiceClient;
    private final WeatherServiceClient weatherServiceClient;
    private final ParcelServiceClient parcelServiceClient;
    private final CultureServiceClient cultureServiceClient;
    private final PlanIrrigationRepository planIrrigationRepository;
    private final FeatureEngineeringService featureEngineeringService;

    @Transactional
    public IrrigationPlanResponseDTO genererPlanning(Long parcelleId, String token) {
        log.info("Generating planning for parcel ID: {} with token", parcelleId);
        
        // 1. Fetch Parcel data
        Map<String, Object> parcelleData = parcelServiceClient.getParcelle(parcelleId, token);
        Double lat = getDouble(parcelleData.get("latitude"));
        Double lon = getDouble(parcelleData.get("longitude"));

        if (lat == null || lon == null) {
            log.error("Coordinates missing for parcel ID: {}", parcelleId);
            throw new IllegalArgumentException("Coordonnées de la parcelle manquantes.");
        }

        // 2. Fetch Culture data
        List<CultureDTO> cultures = cultureServiceClient.getCulturesByParcelId(parcelleId, token);
        if (cultures == null || cultures.isEmpty()) {
            log.error("No culture found for parcel ID: {}", parcelleId);
            throw new IllegalArgumentException("Aucune culture associée à cette parcelle.");
        }
        CultureDTO culture = cultures.get(0); 

        // 3. Fetch Weather data
        WeatherResponseDTO weatherData = weatherServiceClient.getWeatherData(lat, lon, 30, 15);

        // 4. Build Request for AI Service (Predict 15d raw data)
        List<DailyFeatureDTO> features = featureEngineeringService.buildFeatures(
                parcelleData,
                culture,
                weatherData.getHistory(),
                weatherData.getForecast()
        );

        AiPredictionRequestDTO aiRequest = AiPredictionRequestDTO.builder()
                .features(features)
                .constraints(ConstraintsDTO.builder()
                        .irrigationEfficiency(0.9)
                        .minLitersPerDay(0.0)
                        .maxLitersPerDay(100000.0)
                        .build())
                .debug(true)
                .build();

        // 5. Call AI Service
        AiPredictionResponseDTO aiResponse = aiServiceClient.predict15Days(aiRequest);

        // 6. Store Plan and Programs
        PlanIrrigation plan = PlanIrrigation.builder()
                .parcelleId(parcelleId)
                .creeLe(LocalDateTime.now())
                .totalEauLitres(aiResponse.getPredictions().stream().mapToDouble(p -> 
                        p.getEauLitre() != null ? p.getEauLitre() : 0.0).sum())
                .build();

        var programmes = aiResponse.getPredictions().stream().map(pred -> 
                ProgrammeIrrigation.builder()
                        .planIrrigation(plan)
                        .dateIrrigation(LocalDate.parse(pred.getDate()))
                        .eauLitres(pred.getEauLitre() != null ? pred.getEauLitre() : 0.0)
                        .build()
        ).collect(Collectors.toList());

        plan.setProgrammes(programmes);
        PlanIrrigation savedPlan = planIrrigationRepository.save(plan);

        return IrrigationPlanResponseDTO.builder()
                .parcelleId(parcelleId)
                .totalEauLitres(savedPlan.getTotalEauLitres())
                .programme(savedPlan.getProgrammes().stream().map(p -> 
                        IrrigationPlanResponseDTO.ProgrammeDTO.builder()
                                .date(p.getDateIrrigation())
                                .eauLitres(p.getEauLitres())
                                .build()
                ).collect(Collectors.toList()))
                .build();
    }

    @Transactional(readOnly = true)
    public List<IrrigationPlanHistoryDTO> consulterHistorique(Long parcelleId, String token) {
        List<PlanIrrigation> plans;
        if (parcelleId == null) {
            List<Map<String, Object>> userParcels = parcelServiceClient.getAllParcelles(token);
            List<Long> userParcelIds = userParcels.stream()
                    .filter(p -> p.get("id") != null)
                    .map(p -> ((Number) p.get("id")).longValue())
                    .collect(Collectors.toList());
            
            if (userParcelIds.isEmpty()) {
                plans = List.of();
            } else {
                plans = planIrrigationRepository.findByParcelleIdInOrderByCreeLeDesc(userParcelIds);
            }
        } else {
            plans = planIrrigationRepository.findByParcelleIdOrderByCreeLeDesc(parcelleId);
        }

        return plans.stream().map(plan ->
                IrrigationPlanHistoryDTO.builder()
                        .planId(plan.getId())
                        .parcelleId(plan.getParcelleId())
                        .creeLe(plan.getCreeLe())
                        .totalEauLitres(plan.getTotalEauLitres())
                        .programme(plan.getProgrammes().stream()
                                .map(p -> IrrigationPlanHistoryDTO.ProgrammeDTO.builder()
                                        .date(p.getDateIrrigation())
                                        .eauLitres(p.getEauLitres())
                                        .build())
                                .collect(Collectors.toList()))
                        .build()
        ).collect(Collectors.toList());
    }


    private Double getDouble(Object o) {
        if (o instanceof Number) return ((Number) o).doubleValue();
        if (o instanceof String) {
               try { return Double.parseDouble((String) o); } catch (Exception e) {}
        }
        return null;
    }
}
