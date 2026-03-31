package com.irriclim.parcelservice.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Gestionnaire global des exceptions — Centralise la gestion des erreurs.
 *
 * Principes SOLID :
 * S — Responsabilité unique : gestion des erreurs HTTP
 * O — Ouvert à l'extension : ajouter de nouveaux @ExceptionHandler
 */
@RestControllerAdvice
public class GestionnaireGlobalExceptions {

    /**
     * Gère les erreurs 404 — Ressource non trouvée.
     */
    @ExceptionHandler(RessourceNonTrouveeException.class)
    public ResponseEntity<Map<String, Object>> gererRessourceNonTrouvee(
            RessourceNonTrouveeException ex) {

        Map<String, Object> erreur = new HashMap<>();
        erreur.put("timestamp", LocalDateTime.now());
        erreur.put("statut", HttpStatus.NOT_FOUND.value());
        erreur.put("erreur", "Ressource non trouvée");
        erreur.put("message", ex.getMessage());

        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(erreur);
    }

    /**
     * Gère les erreurs de validation (400 — Bad Request).
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> gererErreurValidation(
            MethodArgumentNotValidException ex) {

        Map<String, String> champsEnErreur = new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach(erreur -> {
            String nomChamp = ((FieldError) erreur).getField();
            String messageErreur = erreur.getDefaultMessage();
            champsEnErreur.put(nomChamp, messageErreur);
        });

        Map<String, Object> reponse = new HashMap<>();
        reponse.put("timestamp", LocalDateTime.now());
        reponse.put("statut", HttpStatus.BAD_REQUEST.value());
        reponse.put("erreur", "Erreur de validation");
        reponse.put("details", champsEnErreur);

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(reponse);
    }

    /**
     * Gère toutes les autres exceptions (500 — Internal Server Error).
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> gererExceptionGenerale(Exception ex) {

        Map<String, Object> erreur = new HashMap<>();
        erreur.put("timestamp", LocalDateTime.now());
        erreur.put("statut", HttpStatus.INTERNAL_SERVER_ERROR.value());
        erreur.put("erreur", "Erreur interne du serveur");
        erreur.put("message", ex.getMessage());

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(erreur);
    }
}
