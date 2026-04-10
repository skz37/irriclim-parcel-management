package com.pfa.planningservice.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class IrrigationPlanHistoryDTO {
    private Long planId;
    private Long parcelleId;
    private LocalDateTime creeLe;
    private Double totalEauLitres;
    private List<ProgrammeDTO> programme;

    @Data
    @Builder
    public static class ProgrammeDTO {
        private LocalDate date;
        private Double eauLitres;
    }
}
