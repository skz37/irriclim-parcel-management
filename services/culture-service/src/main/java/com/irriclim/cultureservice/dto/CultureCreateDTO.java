package com.irriclim.cultureservice.dto;

import com.irriclim.cultureservice.entity.enums.Saison;
import com.irriclim.cultureservice.entity.enums.StadePhenologique;
import com.irriclim.cultureservice.entity.enums.TypeAgrume;
import jakarta.validation.constraints.*;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CultureCreateDTO {

    @NotNull(message = "L'ID de la parcelle est obligatoire")
    private Long parcelleId;

    @NotNull(message = "Le type d'agrume est obligatoire")
    private TypeAgrume typeAgrume;

    @NotNull(message = "La saison est obligatoire")
    private Saison saison;

    @NotNull(message = "Le stade phénologique est obligatoire")
    private StadePhenologique stadePhenologique;

    @NotNull(message = "Le coefficient cultural (Kc) est obligatoire")
    @DecimalMin(value = "0.0", message = "Le Kc doit être >= 0.0")
    @DecimalMax(value = "1.2", message = "Le Kc doit être <= 1.2")
    private Double kcCulture;
}
