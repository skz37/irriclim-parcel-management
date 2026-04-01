package com.irriclim.cultureservice;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.sql.Connection;

@Component
@RequiredArgsConstructor
@Slf4j
public class DatabaseConnectionChecker implements CommandLineRunner {

    private final DataSource dataSource;

    @Override
    public void run(String... args) {
        try (Connection connection = dataSource.getConnection()) {
            log.info("""

                    **********************************************************
                    *   🟢 SUCCÈS : BASE DE DONNÉES CONNECTÉE !              *
                    **********************************************************
                    *   🔗 URL : {}
                    **********************************************************
                    """, connection.getMetaData().getURL());
        } catch (Exception e) {
            log.error("""

                    **********************************************************
                    *   ❌ ERREUR : ÉCHEC DE CONNEXION !                     *
                    **********************************************************
                    *   ⚠️ CAUSE : {}
                    **********************************************************
                    """, e.getMessage());
        }
    }
}
