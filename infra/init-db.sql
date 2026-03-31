-- ═══════════════════════════════════════════════════════════════════
-- IrriClim — Script d'initialisation PostgreSQL
-- Base de données : parcels_db
-- Conforme au modèle Parcelle.java du Parcel Service
-- ═══════════════════════════════════════════════════════════════════

-- (Les bases de données ont été créées manuellement dans pgAdmin)
-- Assurez-vous d'exécuter ce script EN ÉTANT CONNECTÉ à parcels_db !

-- ═══════════════════════════════════════════════
-- Création des bases de données pour les autres services
-- Ces bases seront utilisées lorsque vos collègues vous enverront leur code.
-- ═══════════════════════════════════════════════
CREATE DATABASE cultures_db;
CREATE DATABASE auth_db;
CREATE DATABASE ai_db;
CREATE DATABASE weather_db;
CREATE DATABASE planning_db;

-- ═══════════════════════════════════════════════
-- Table : parcelles (dans parcels_db)
-- ═══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS parcelles (
    id                    BIGSERIAL PRIMARY KEY,
    nom                   VARCHAR(255) NOT NULL,
    surface_ha            DOUBLE PRECISION,
    densite_arbres_ha     INTEGER,
    date_plantation       DATE,
    profondeur_racines_cm INTEGER,
    latitude              DOUBLE PRECISION,
    longitude             DOUBLE PRECISION,
    adresse               VARCHAR(500),
    type_sol              VARCHAR(100),
    type_irrigation       VARCHAR(100),
    cultures              VARCHAR(500),
    statut                VARCHAR(50) NOT NULL DEFAULT 'Active',
    couleur               VARCHAR(50),
    notes                 TEXT,
    date_creation         TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW(),
    date_modification     TIMESTAMP WITHOUT TIME ZONE DEFAULT NOW()
);

-- ═══════════════════════════════════════════════
-- Index pour la recherche et le filtrage
-- ═══════════════════════════════════════════════
CREATE INDEX idx_parcelles_nom       ON parcelles (nom);
CREATE INDEX idx_parcelles_statut    ON parcelles (statut);
CREATE INDEX idx_parcelles_type_sol  ON parcelles (type_sol);
CREATE INDEX idx_parcelles_type_irr  ON parcelles (type_irrigation);
CREATE INDEX idx_parcelles_adresse   ON parcelles (adresse);

-- ═══════════════════════════════════════════════
-- Données de test — Parcelles agricoles au Maroc
-- ═══════════════════════════════════════════════
INSERT INTO parcelles (nom, surface_ha, densite_arbres_ha, date_plantation, profondeur_racines_cm,
                       latitude, longitude, adresse, type_sol, type_irrigation,
                       cultures, statut, couleur, notes)
VALUES
    -- Parcelle 1 : Oliviers à Meknès
    ('Parcelle Oliviers Meknès',
     12.5, 200, '2018-03-15', 105,
     33.8935, -5.5473, 'Route de Fès, Meknès',
     'Argileux', 'Goutte à goutte',
     'Oliviers', 'Active', '#4CAF50',
     'Parcelle principale d''oliviers. Sol fertile, bon rendement.'),

    -- Parcelle 2 : Agrumes à Berkane
    ('Parcelle Agrumes Berkane',
     8.3, 350, '2020-01-10', 75,
     34.9200, -2.3200, 'Zone agricole Berkane',
     'Limoneux', 'Goutte à goutte',
     'Orangers, Clémentiniers', 'Active', '#FF9800',
     'Plantation récente d''agrumes. Irrigation optimisée.'),

    -- Parcelle 3 : Blé à Fès
    ('Parcelle Blé Fès',
     25.0, NULL, '2024-10-01', 15,
     34.0331, -5.0003, 'Plaine du Saïss, Fès',
     'Limoneux', 'Aspersion',
     'Blé tendre', 'Active', '#FFC107',
     'Grande parcelle céréalière. Rotation avec légumineuses.'),

    -- Parcelle 4 : Maraîchage à Souss-Massa
    ('Parcelle Maraîchage Agadir',
     5.0, NULL, '2023-06-01', 30,
     30.4278, -9.5981, 'Souss-Massa, Agadir',
     'Sableux', 'Goutte à goutte',
     'Tomates, Poivrons, Courgettes', 'Active', '#E91E63',
     'Culture sous serre. Exportation vers l''Europe.'),

    -- Parcelle 5 : Palmiers dattiers à Errachidia
    ('Parcelle Palmiers Errachidia',
     15.0, 120, '2010-05-20', 200,
     31.9314, -4.4267, 'Oasis de Ziz, Errachidia',
     'Sableux', 'Irrigation par submersion',
     'Palmiers dattiers (Mejhoul)', 'Active', '#795548',
     'Oasis traditionnelle. Variété Mejhoul premium.'),

    -- Parcelle 6 : Vignoble à Meknès (inactive)
    ('Ancien Vignoble Meknès',
     3.2, 400, '2005-04-10', 200,
     33.8700, -5.5300, 'Région viticole Meknès',
     'Argileux', 'Goutte à goutte',
     'Vignes', 'Inactive', '#9E9E9E',
     'Vignoble en reconversion. Prévu pour oliviers en 2026.'),

    -- Parcelle 7 : Arganiers à Essaouira
    ('Parcelle Arganiers Essaouira',
     20.0, 80, '2015-02-28', 165,
     31.5085, -9.7595, 'Zone protégée, Essaouira',
     'Rocheux', 'Pluvial',
     'Arganiers', 'Active', '#8BC34A',
     'Arganiers endémiques. Culture biologique certifiée.'),

    -- Parcelle 8 : Amandiers à Tafraout
    ('Parcelle Amandiers Tafraout',
     7.8, 150, '2019-11-15', 90,
     29.7227, -8.9752, 'Vallée de Tafraout, Anti-Atlas',
     'Rocheux', 'Goutte à goutte',
     'Amandiers', 'Active', '#CDDC39',
     'Terrasses en montagne. Floraison spectaculaire en février.');

-- ═══════════════════════════════════════════════
-- Vérification
-- ═══════════════════════════════════════════════
SELECT 'Base parcels_db initialisée avec ' || COUNT(*) || ' parcelles.' AS message
FROM parcelles;
