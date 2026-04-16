package com.irriclim.parcelservice.util;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.Base64;

/**
 * Utilitaire pour manipuler les tokens JWT.
 * Permet d'extraire l'email (claim 'username' ou 'sub') sans dépendances de sécurité lourdes.
 */
public class JwtUtils {

    private static final Logger log = LoggerFactory.getLogger(JwtUtils.class);
    private static final ObjectMapper objectMapper = new ObjectMapper();

    /**
     * Extrait l'email de l'utilisateur à partir du Header Authorization (Bearer <token>).
     */
    public static String extraireEmail(String authorizationHeader) {
        if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            log.warn("Tentative d'accès sans token Bearer valide");
            return "anonymous@irriclim.com";
        }

        try {
            String token = authorizationHeader.substring(7);
            String[] parts = token.split("\\.");
            if (parts.length < 2) return "anonymous@irriclim.com";

            // Le payload est la 2ème partie (index 1)
            String payload = new String(Base64.getUrlDecoder().decode(parts[1]));
            JsonNode node = objectMapper.readTree(payload);

            // LexikJWT utilise 'username' par défaut, mais 'sub' est le standard
            if (node.has("username")) {
                return node.get("username").asText();
            } else if (node.has("sub")) {
                return node.get("sub").asText();
            }

            return "anonymous@irriclim.com";
        } catch (Exception e) {
            log.error("Erreur lors de l'extraction de l'email du token : {}", e.getMessage());
            return "anonymous@irriclim.com";
        }
    }
}
