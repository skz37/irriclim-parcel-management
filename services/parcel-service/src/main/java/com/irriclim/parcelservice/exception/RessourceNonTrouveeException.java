package com.irriclim.parcelservice.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

/**
 * Exception métier — Ressource non trouvée (HTTP 404).
 *
 * Principes SOLID :
 * S — Responsabilité unique : représente une erreur 404 métier
 */
@ResponseStatus(HttpStatus.NOT_FOUND)
public class RessourceNonTrouveeException extends RuntimeException {

    public RessourceNonTrouveeException(String message) {
        super(message);
    }

    public RessourceNonTrouveeException(String ressource, Long id) {
        super(String.format("%s avec l'id %d n'existe pas", ressource, id));
    }
}
