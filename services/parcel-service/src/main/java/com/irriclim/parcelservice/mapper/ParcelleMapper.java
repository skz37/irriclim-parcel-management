package com.irriclim.parcelservice.mapper;

import com.irriclim.parcelservice.dto.ParcelleDto;
import com.irriclim.parcelservice.model.Parcelle;
import org.springframework.stereotype.Component;

/**
 * Mapper — Conversion entre l'entité Parcelle et le DTO ParcelleDto.
 *
 * Principes SOLID :
 * S — Responsabilité unique : conversion seulement
 * D — Inversion de dépendance : injecté via Spring (@Component)
 *
 * Couplage faible : aucune logique métier ici.
 */
@Component
public class ParcelleMapper {

    /**
     * Convertit une entité Parcelle en DTO.
     */
    public ParcelleDto versDto(Parcelle entite) {
        if (entite == null)
            return null;

        ParcelleDto dto = new ParcelleDto();
        dto.setId(entite.getId());
        dto.setNom(entite.getNom());
        dto.setSurfaceHa(entite.getSurfaceHa());
        dto.setDensiteArbresHa(entite.getDensiteArbresHa());
        dto.setDatePlantation(entite.getDatePlantation());
        dto.setProfondeurRacinesCm(entite.getProfondeurRacinesCm());
        dto.setLatitude(entite.getLatitude());
        dto.setLongitude(entite.getLongitude());
        dto.setAdresse(entite.getAdresse());
        dto.setTypeSol(entite.getTypeSol());
        dto.setTypeIrrigation(entite.getTypeIrrigation());
        dto.setCultures(entite.getCultures());
        dto.setStatut(entite.getStatut());
        dto.setCouleur(entite.getCouleur());
        dto.setNotes(entite.getNotes());
        dto.setUserId(entite.getUserId());
        dto.setDateCreation(entite.getDateCreation());
        dto.setDateModification(entite.getDateModification());
        return dto;
    }

    /**
     * Convertit un DTO en entité Parcelle (pour création).
     */
    public Parcelle versEntite(ParcelleDto dto) {
        if (dto == null)
            return null;

        Parcelle entite = new Parcelle();
        entite.setNom(dto.getNom());
        entite.setSurfaceHa(dto.getSurfaceHa());
        entite.setDensiteArbresHa(dto.getDensiteArbresHa());
        entite.setDatePlantation(dto.getDatePlantation());
        entite.setLatitude(dto.getLatitude());
        entite.setLongitude(dto.getLongitude());
        entite.setAdresse(dto.getAdresse());
        entite.setTypeSol(dto.getTypeSol());
        entite.setTypeIrrigation(dto.getTypeIrrigation());
        entite.setCultures(dto.getCultures());
        entite.setStatut(dto.getStatut());
        entite.setCouleur(dto.getCouleur());
        entite.setNotes(dto.getNotes());
        entite.setUserId(dto.getUserId());
        return entite;
    }

    /**
     * Met à jour une entité existante avec les données du DTO.
     */
    public void mettreAJourEntite(Parcelle entite, ParcelleDto dto) {
        if (dto.getNom() != null)
            entite.setNom(dto.getNom());
        if (dto.getSurfaceHa() != null)
            entite.setSurfaceHa(dto.getSurfaceHa());
        if (dto.getDensiteArbresHa() != null)
            entite.setDensiteArbresHa(dto.getDensiteArbresHa());
        if (dto.getDatePlantation() != null)
            entite.setDatePlantation(dto.getDatePlantation());
        if (dto.getLatitude() != null)
            entite.setLatitude(dto.getLatitude());
        if (dto.getLongitude() != null)
            entite.setLongitude(dto.getLongitude());
        if (dto.getAdresse() != null)
            entite.setAdresse(dto.getAdresse());
        if (dto.getTypeSol() != null)
            entite.setTypeSol(dto.getTypeSol());
        if (dto.getTypeIrrigation() != null)
            entite.setTypeIrrigation(dto.getTypeIrrigation());
        if (dto.getCultures() != null)
            entite.setCultures(dto.getCultures());
        if (dto.getStatut() != null)
            entite.setStatut(dto.getStatut());
        if (dto.getCouleur() != null)
            entite.setCouleur(dto.getCouleur());
        if (dto.getNotes() != null)
            entite.setNotes(dto.getNotes());
    }
}
