-- ==============================================================
-- IrriClim - Culture Service
-- Script d'initialisation de la base de données
-- ==============================================================

-- ══════════════════════════════════════════════
-- 1. Création de la table CULTURES
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS cultures (
    id                  BIGSERIAL PRIMARY KEY,
    parcelle_id         BIGINT       NOT NULL,
    type_agrume         VARCHAR(20)  NOT NULL
        CHECK (type_agrume IN ('ORANGER','CITRONNIER','MANDARINIER','CLEMENTINIER','PAMPLEMOUSSE')),
    saison              VARCHAR(15)  NOT NULL
        CHECK (saison IN ('PRINTEMPS','ETE','AUTOMNE','HIVER')),
    stade_phenologique  VARCHAR(20)  NOT NULL
        CHECK (stade_phenologique IN ('DORMANCE','FLORAISON','NOUAISON','GROSSISSEMENT','MATURATION','RECOLTE')),
    kc_culture          DOUBLE PRECISION NOT NULL
        CHECK (kc_culture >= 0.0 AND kc_culture <= 1.2),
    created_at          TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP
);

-- ══════════════════════════════════════════════
-- 2. Création de la table OBSERVATIONS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS observations (
    id                   BIGSERIAL PRIMARY KEY,
    culture_id           BIGINT       NOT NULL REFERENCES cultures(id) ON DELETE CASCADE,
    date_observation     DATE         NOT NULL,
    type_observation     VARCHAR(50)  NOT NULL,
    description          TEXT         NOT NULL,
    temperature_relevee  NUMERIC(5,2),
    humidite_sol         NUMERIC(5,2),
    etat_sante           VARCHAR(50),
    photos_url           TEXT[],
    created_by           VARCHAR(100) NOT NULL,
    created_at           TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ══════════════════════════════════════════════
-- 3. Création de la table IRRIGATIONS
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS irrigations (
    id                BIGSERIAL PRIMARY KEY,
    culture_id        BIGINT       NOT NULL REFERENCES cultures(id) ON DELETE CASCADE,
    date_irrigation   DATE         NOT NULL,
    quantite_eau_mm   NUMERIC(10,2),
    duree_minutes     INTEGER,
    type_irrigation   VARCHAR(50)
        CHECK (type_irrigation IN ('Goutte à goutte','Aspersion','Gravité','Manuel')),
    notes             TEXT,
    created_at        TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ══════════════════════════════════════════════
-- 4. Création de la table ALERTES
-- ══════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS alertes (
    id            BIGSERIAL PRIMARY KEY,
    culture_id    BIGINT REFERENCES cultures(id) ON DELETE SET NULL,
    type_alerte   VARCHAR(50)  NOT NULL
        CHECK (type_alerte IN ('Irrigation nécessaire','Maladie détectée','Ravageurs','Météo défavorable','Récolte proche','Autre')),
    severite      VARCHAR(20)  NOT NULL
        CHECK (severite IN ('Info','Attention','Urgent')),
    message       TEXT         NOT NULL,
    date_alerte   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    statut        VARCHAR(20)  DEFAULT 'Active'
        CHECK (statut IN ('Active','Résolue','Ignorée')),
    resolue_le    TIMESTAMP,
    resolue_par   VARCHAR(100)
);

-- ══════════════════════════════════════════════
-- 5. Index pour les performances
-- ══════════════════════════════════════════════
CREATE INDEX IF NOT EXISTS idx_cultures_parcelle      ON cultures(parcelle_id);
CREATE INDEX IF NOT EXISTS idx_cultures_type           ON cultures(type_agrume);
CREATE INDEX IF NOT EXISTS idx_observations_culture    ON observations(culture_id);
CREATE INDEX IF NOT EXISTS idx_observations_date       ON observations(date_observation);
CREATE INDEX IF NOT EXISTS idx_irrigations_culture     ON irrigations(culture_id);
CREATE INDEX IF NOT EXISTS idx_irrigations_date        ON irrigations(date_irrigation);
CREATE INDEX IF NOT EXISTS idx_alertes_culture         ON alertes(culture_id);
CREATE INDEX IF NOT EXISTS idx_alertes_statut          ON alertes(statut);

-- ══════════════════════════════════════════════
-- 6. Données d'exemple
-- ══════════════════════════════════════════════
INSERT INTO cultures (parcelle_id, type_agrume, saison, stade_phenologique, kc_culture) VALUES
    (1, 'ORANGER',      'PRINTEMPS', 'FLORAISON',      0.65),
    (1, 'CITRONNIER',   'PRINTEMPS', 'DORMANCE',       0.55),
    (2, 'MANDARINIER',  'ETE',       'GROSSISSEMENT',  0.85),
    (2, 'PAMPLEMOUSSE', 'ETE',       'MATURATION',     0.30),
    (3, 'CLEMENTINIER', 'AUTOMNE',   'NOUAISON',       0.75),
    (3, 'ORANGER',      'HIVER',     'RECOLTE',        0.90)
ON CONFLICT DO NOTHING;

INSERT INTO observations (culture_id, date_observation, type_observation, description, temperature_relevee, humidite_sol, etat_sante, created_by) VALUES
    (1, '2026-03-15', 'Visuelle',    'Floraison abondante, bon développement',        22.50, 65.00, 'Bon',      'admin'),
    (2, '2026-03-16', 'Capteur IoT', 'Humidité du sol faible, irrigation recommandée', 28.00, 35.00, 'Attention', 'capteur-01'),
    (3, '2026-03-17', 'Visuelle',    'Fruits en grossissement normal',                 25.00, 55.00, 'Excellent', 'admin')
ON CONFLICT DO NOTHING;

INSERT INTO irrigations (culture_id, date_irrigation, quantite_eau_mm, duree_minutes, type_irrigation, notes) VALUES
    (1, '2026-03-15', 25.50, 45, 'Goutte à goutte', 'Irrigation matinale programmée'),
    (2, '2026-03-16', 30.00, 60, 'Aspersion',       'Irrigation suite à alerte sécheresse'),
    (3, '2026-03-17', 20.00, 30, 'Goutte à goutte', 'Irrigation régulière')
ON CONFLICT DO NOTHING;

INSERT INTO alertes (culture_id, type_alerte, severite, message, statut) VALUES
    (2, 'Irrigation nécessaire', 'Urgent',    'Humidité du sol critique (35%). Irrigation immédiate recommandée.', 'Active'),
    (4, 'Récolte proche',        'Info',      'Les pamplemousses de la parcelle 2 approchent de la maturité.',    'Active'),
    (5, 'Maladie détectée',      'Attention', 'Traces de cochenilles observées sur les clémentiniers.',           'Active')
ON CONFLICT DO NOTHING;

-- ══════════════════════════════════════════════
-- Fin du script d'initialisation
-- ══════════════════════════════════════════════
