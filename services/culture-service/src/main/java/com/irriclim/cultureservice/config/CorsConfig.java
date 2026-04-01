package com.irriclim.cultureservice.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.Arrays;

@Configuration
public class CorsConfig {

        @Value("${cors.allowed-origins:http://localhost:3002}")
        private String[] allowedOrigins;

        @Bean
        public CorsFilter corsFilter() {
                UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
                CorsConfiguration config = new CorsConfiguration();

                // Autoriser les credentials
                config.setAllowCredentials(true);

                // Origines autorisées
                config.setAllowedOrigins(Arrays.asList(allowedOrigins));

                // Méthodes HTTP autorisées
                config.setAllowedMethods(Arrays.asList(
                                "GET",
                                "POST",
                                "PUT",
                                "PATCH",
                                "DELETE",
                                "OPTIONS"));

                // Headers autorisés
                config.setAllowedHeaders(Arrays.asList(
                                "Origin",
                                "Content-Type",
                                "Accept",
                                "Authorization",
                                "Access-Control-Request-Method",
                                "Access-Control-Request-Headers",
                                "X-Requested-With"));

                // Headers exposés
                config.setExposedHeaders(Arrays.asList(
                                "Access-Control-Allow-Origin",
                                "Access-Control-Allow-Credentials",
                                "Authorization",
                                "Content-Disposition"));

                // Cache de 1 heure
                config.setMaxAge(3600L);

                // Appliquer à tous les endpoints
                source.registerCorsConfiguration("/**", config);

                return new CorsFilter(source);
        }
}
