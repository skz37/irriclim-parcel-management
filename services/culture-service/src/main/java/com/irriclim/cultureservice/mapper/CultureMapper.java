package com.irriclim.cultureservice.mapper;

import com.irriclim.cultureservice.dto.CultureCreateDTO;
import com.irriclim.cultureservice.dto.CultureDTO;
import com.irriclim.cultureservice.entity.Culture;
import org.springframework.stereotype.Component;

@Component
public class CultureMapper {

    // Entity → DTO (response)
    public CultureDTO toDTO(Culture culture) {
        return CultureDTO.builder()
                .id(culture.getId())
                .parcelleId(culture.getParcelleId())
                .typeAgrume(culture.getTypeAgrume())
                .saison(culture.getSaison())
                .stadePhenologique(culture.getStadePhenologique())
                .kcCulture(culture.getKcCulture())
                .userId(culture.getUserId())
                .createdAt(culture.getCreatedAt())
                .updatedAt(culture.getUpdatedAt())
                .build();
    }

    // CreateDTO → Entity (pour POST)
    public Culture toEntity(CultureCreateDTO dto) {
        return Culture.builder()
                .parcelleId(dto.getParcelleId())
                .typeAgrume(dto.getTypeAgrume())
                .saison(dto.getSaison())
                .stadePhenologique(dto.getStadePhenologique())
                .kcCulture(dto.getKcCulture())
                .build();
    }

    // DTO → Entity (pour PUT)
    public Culture toEntity(CultureDTO dto) {
        return Culture.builder()
                .id(dto.getId())
                .parcelleId(dto.getParcelleId())
                .typeAgrume(dto.getTypeAgrume())
                .saison(dto.getSaison())
                .stadePhenologique(dto.getStadePhenologique())
                .kcCulture(dto.getKcCulture())
                .userId(dto.getUserId())
                .build();
    }
}
