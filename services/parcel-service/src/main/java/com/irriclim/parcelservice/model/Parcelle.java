package com.irriclim.parcelservice.model;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

/**
 * Entité JPA — Représente une parcelle agricole.
 *
 * Principes SOLID :
 * S — Responsabilité unique : modèle de données + calcul profondeur racines
 * O — Ouvert à l'extension, fermé à la modification
 */
@Entity
@Table(name = "parcelles")
public class Parcelle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    @Column(name = "surface_ha")
    private Double surfaceHa;

    @Column(name = "densite_arbres_ha")
    private Integer densiteArbresHa;

    @Column(name = "date_plantation")
    private LocalDate datePlantation;

    @Column(name = "profondeur_racines_cm")
    private Integer profondeurRacinesCm;

    private Double latitude;

    private Double longitude;

    private String adresse;

    @Column(name = "type_sol")
    private String typeSol;

    @Column(name = "type_irrigation")
    private String typeIrrigation;

    private String cultures;

    @Column(nullable = false)
    private String statut;

    private String couleur;

    private String notes;

    @Column(name = "user_id")
    private String userId;

    @Column(name = "date_creation", updatable = false)
    private LocalDateTime dateCreation;

    @Column(name = "date_modification")
    private LocalDateTime dateModification;

    // ── Constructeurs ──

    public Parcelle() {
    }

    public Parcelle(Long id, String nom, Double surfaceHa, Integer densiteArbresHa,
            LocalDate datePlantation, Integer profondeurRacinesCm,
            Double latitude, Double longitude, String adresse,
            String typeSol, String typeIrrigation, String cultures,
            String statut, String couleur, String notes,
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
        this.dateCreation = dateCreation;
        this.dateModification = dateModification;
    }

    // ── Callbacks JPA ──

    @PrePersist
    public void avantCreation() {
        this.dateCreation = LocalDateTime.now();
        this.dateModification = LocalDateTime.now();
        calculerProfondeurRacines();
        if (this.statut == null) {
            this.statut = "Active";
        }
    }

    @PreUpdate
    public void avantModification() {
        this.dateModification = LocalDateTime.now();
        calculerProfondeurRacines();
    }

    /** Calcule la profondeur des racines : min(âge_années × 15, 200). */
    private void calculerProfondeurRacines() {
        if (this.datePlantation != null) {
            long ageAnnees = ChronoUnit.YEARS.between(this.datePlantation, LocalDate.now());
            this.profondeurRacinesCm = (int) Math.min(ageAnnees * 15, 200);
        }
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

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public LocalDateTime getDateCreation() {
        return dateCreation;
    }

    public void setDateCreation(LocalDateTime dateCreation) {
        this.dateCreation = dateCreation;
    }

    public LocalDateTime getDateModification() {
        return dateModification;
    }

    public void setDateModification(LocalDateTime dateModification) {
        this.dateModification = dateModification;
    }
}
