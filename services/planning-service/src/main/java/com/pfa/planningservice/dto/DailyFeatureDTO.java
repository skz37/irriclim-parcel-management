package com.pfa.planningservice.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@JsonPropertyOrder({
    "date",
    "temperature_2m",
    "relativehumidity_2m",
    "vpd_kpa",
    "precipitation",
    "evapotranspiration",
    "windspeed_10m",
    "type_agrume",
    "saison",
    "stade_phenologique",
    "kc_culture",
    "surface_ha",
    "densite_arbres_ha",
    "profondeur_racines_cm",
    "pluie_cumul_7j",
    "deficit_hydrique",
    "etp_x_kc",
    "mois"
})
public class DailyFeatureDTO {

    @JsonProperty("date")
    private String date;

    @JsonProperty("temperature_2m")
    private Double temperature2m;

    @JsonProperty("relativehumidity_2m")
    private Double relativeHumidity2m;

    @JsonProperty("vpd_kpa")
    private Double vpdKpa;

    @JsonProperty("precipitation")
    private Double precipitation;

    @JsonProperty("evapotranspiration")
    private Double evapotranspiration;

    @JsonProperty("windspeed_10m")
    private Double windspeed10m;

    @JsonProperty("type_agrume")
    private String typeAgrume;

    @JsonProperty("saison")
    private String saison;

    @JsonProperty("stade_phenologique")
    private String stadePhenologique;

    @JsonProperty("kc_culture")
    private Double kcCulture;

    @JsonProperty("surface_ha")
    private Double surfaceHa;

    @JsonProperty("densite_arbres_ha")
    private Double densiteArbresHa;

    @JsonProperty("profondeur_racines_cm")
    private Double profondeurRacinesCm;

    @JsonProperty("pluie_cumul_7j")
    private Double pluieCumul7j;

    @JsonProperty("deficit_hydrique")
    private Double deficitHydrique;

    @JsonProperty("etp_x_kc")
    private Double etpXKc;

    @JsonProperty("mois")
    private Integer mois;
}
