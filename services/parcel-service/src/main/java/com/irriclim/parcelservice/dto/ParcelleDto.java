package com.irriclim.parcelservice.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * DTO — Objet de transfert pour les parcelles.
 *
 * Principes SOLID :
 * S — Responsabilité unique : transport des données
 * I — Ségrégation : seulement les champs nécessaires
 *
 * Couplage faible : sépare l'entité JPA de l'API REST.
 */
public class ParcelleDto {

    private Long id;

    @NotBlank(message = "Le nom de la parcelle est obligatoire")
    private String nom;

    @Positive(message = "La surface doit être positive")
    private Double surfaceHa;

    private Integer densiteArbresHa;
    private LocalDate datePlantation;
    private Integer profondeurRacinesCm;
    private Double latitude;
    private Double longitude;
    private String adresse;
    private String typeSol;
    private String typeIrrigation;
    private String cultures;
    private String statut;
    private String couleur;
    private String notes;
    private String userId;
    private LocalDateTime dateCreation;
    private LocalDateTime dateModification;

    // ── Constructeurs ──

    public ParcelleDto() {
    }

    public ParcelleDto(Long id, String nom, Double surfaceHa, Integer densiteArbresHa,
            LocalDate datePlantation, Integer profondeurRacinesCm,
            Double latitude, Double longitude, String adresse,
            String typeSol, String typeIrrigation, String cultures,
            String statut, String couleur, String notes, String userId,
            LocalDateTime dateCreation, LocalDateTime dateModification) {
        this.id = id;
        this.nom = nom;
        this.surfaceHa = surfaceHa;
        this.densiteArbresHa = densiteArbresHa;
        this.datePlantation = datePlantation;
        this.profondeurRacinesCm = profondeurRacinesCm;
        this.latitude = latitude;
        this.longitude = longitude;
        this.adresse = adresse;
        this.typeSol = typeSol;
        this.typeIrrigation = typeIrrigation;
        this.cultures = cultures;
        this.statut = statut;
        this.couleur = couleur;
        this.notes = notes;
        this.userId = userId;
        this.dateCreation = dateCreation;
        this.dateModification = dateModification;
    }

    // ── Getters & Setters ──

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public Double getSurfaceHa() {
        return surfaceHa;
    }

    public void setSurfaceHa(Double surfaceHa) {
        this.surfaceHa = surfaceHa;
    }

    public Integer getDensiteArbresHa() {
        return densiteArbresHa;
    }

    public void setDensiteArbresHa(Integer densiteArbresHa) {
        this.densiteArbresHa = densiteArbresHa;
    }

    public LocalDate getDatePlantation() {
        return datePlantation;
    }

    public void setDatePlantation(LocalDate datePlantation) {
        this.datePlantation = datePlantation;
    }

    public Integer getProfondeurRacinesCm() {
        return profondeurRacinesCm;
    }

    public void setProfondeurRacinesCm(Integer profondeurRacinesCm) {
        this.profondeurRacinesCm = profondeurRacinesCm;
    }

    public Double getLatitude() {
        return latitude;
    }

    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }

    public Double getLongitude() {
        return longitude;
    }

    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }

    public String getAdresse() {
        return adresse;
    }

    public void setAdresse(String adresse) {
        this.adresse = adresse;
    }

    public String getTypeSol() {
        return typeSol;
    }

    public void setTypeSol(String typeSol) {
        this.typeSol = typeSol;
    }

    public String getTypeIrrigation() {
        return typeIrrigation;
    }

    public void setTypeIrrigation(String typeIrrigation) {
        this.typeIrrigation = typeIrrigation;
    }

    public String getCultures() {
        return cultures;
    }

    public void setCultures(String cultures) {
        this.cultures = cultures;
    }

    public String getStatut() {
        return statut;
    }

    public void setStatut(String statut) {
        this.statut = statut;
    }

    public String getCouleur() {
        return couleur;
    }

    public void setCouleur(String couleur) {
        this.couleur = couleur;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public void setDateCreation(LocalDateTime dateCreation) {
        this.dateCreation = dateCreation;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public LocalDateTime getDateModification() {
        return dateModification;
    }

    public void setDateModification(LocalDateTime dateModification) {
        this.dateModification = dateModification;
    }
}
