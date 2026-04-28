# Diagrammes UML et Modélisation du Système IrriClim

Ce document contient l'ensemble des diagrammes UML et de modélisation de base de données pour le projet **IrriClim**, générés à partir de l'architecture microservices (Spring Boot, Symfony, FastAPI).

---

## 1. Diagramme de Cas d'Utilisation (Use Case Diagram)
Ce diagramme illustre les interactions possibles entre l'agriculteur (l'acteur principal), le système externe (Meteo) et les différentes fonctionnalités de la plateforme.

```plantuml
@startuml Use_Case_Diagram
left to right direction
skinparam packageStyle rectangle

actor "Agriculteur" as User
actor "Open-Meteo API" as Meteo <<System>>

rectangle "Plateforme IrriClim" {
    package "Gestion des Accès" {
        usecase "S'inscrire / Se connecter" as UC1
        usecase "Gérer son profil" as UC2
        usecase "Réinitialiser mot de passe" as UC_Reset
    }
    
    package "Gestion d'Exploitation (Parcelles & Cultures)" {
        usecase "Gérer les parcelles (CRUD)" as UC3
        usecase "Gérer les cultures" as UC4
        usecase "Gérer les interventions" as UC_Interv
        usecase "Gérer les récoltes" as UC_Recolte
        usecase "Enregistrer des observations" as UC_Obs
        usecase "Gérer les alertes" as UC_Alerte
        usecase "Enregistrer une irrigation manuelle" as UC_Irrig
    }
    
    package "Planification & IA" {
        usecase "Générer un plan d'irrigation (15j)" as UC6
        usecase "Consulter l'historique des plans" as UC7
        usecase "Prédire les besoins en eau (ML)" as UC8
        usecase "Consulter la météo" as UC9
    }
}

User --> UC1
User --> UC2
User --> UC_Reset
User --> UC3
User --> UC4
User --> UC_Interv
User --> UC_Recolte
User --> UC_Obs
User --> UC_Alerte
User --> UC_Irrig
User --> UC6
User --> UC7
User --> UC9

UC6 ..> UC8 : <<include>>
UC6 ..> UC9 : <<include>>
UC8 -- Meteo : "Récupère données météo"
UC9 -- Meteo : "Récupère données météo"
@enduml
```

---

## 2. Diagramme de Classes UML (Class Diagram)
Ce diagramme détaille la structure interne orientée objet de l'application, répartie à travers les microservices.

```plantuml
@startuml Class_Diagram_Full
skinparam classAttributeIconSize 0
skinparam linetype ortho

package "Auth Service" {
    class User {
        - id: Integer
        - email: String
        - password: String
        - firstName: String
        - lastName: String
        - roles: List<String>
        - status: UserStatus
        - pinHash: String
        - pinAttempts: int
        + getId(): Integer
        + getEmail(): String
        + isActive(): boolean
        + verifyPin(pin: String): boolean
    }
}

package "Parcel Service" {
    class Parcelle {
        - id: Long
        - nom: String
        - surfaceHa: Double
        - densiteArbresHa: Integer
        - datePlantation: LocalDate
        - profondeurRacinesCm: Integer
        - latitude: Double
        - longitude: Double
        - adresse: String
        - typeSol: String
        - typeIrrigation: String
        - statut: String
        - userId: String
        + calculerProfondeurRacines(): void
    }
}

package "Culture Service" {
    class Culture {
        - id: Long
        - parcelleId: Long
        - typeAgrume: TypeAgrume
        - saison: Saison
        - stadePhenologique: StadePhenologique
        - kcCulture: Double
        - userId: String
    }

    class Irrigation {
        - id: Long
        - cultureId: Long
        - dateIrrigation: LocalDate
        - quantiteEauMm: BigDecimal
        - dureeMinutes: Integer
        - typeIrrigation: String
    }

    class Intervention {
        - id: Long
        - cultureId: Long
        - dateIntervention: LocalDate
        - typeIntervention: String
        - produitUtilise: String
        - quantite: String
        - cout: BigDecimal
    }

    class Observation {
        - id: Long
        - cultureId: Long
        - dateObservation: LocalDate
        - typeObservation: String
        - description: String
        - temperatureRelevee: BigDecimal
        - humiditeSol: BigDecimal
        - etatSante: String
    }

    class Recolte {
        - id: Long
        - cultureId: Long
        - dateRecolte: LocalDate
        - quantiteRecoltee: BigDecimal
        - rendementParHectare: BigDecimal
        - qualite: String
    }

    class Alerte {
        - id: Long
        - cultureId: Long
        - typeAlerte: String
        - severite: String
        - message: String
        - statut: String
    }
}

package "Planning Service" {
    class PlanIrrigation {
        - id: Long
        - parcelleId: Long
        - creeLe: LocalDateTime
        - totalEauLitres: Double
    }

    class ProgrammeIrrigation {
        - id: Long
        - planIrrigation: PlanIrrigation
        - dateIrrigation: LocalDate
        - eauLitres: Double
    }
}

' Relations Logiques
User "1" --> "*" Parcelle : possède >
User "1" --> "*" Culture : gère >
Parcelle "1" --> "*" Culture : contient >
Parcelle "1" --> "*" PlanIrrigation : a >
Culture "1" *-- "*" Irrigation
Culture "1" *-- "*" Intervention
Culture "1" *-- "*" Observation
Culture "1" *-- "*" Recolte
Culture "1" *-- "*" Alerte
PlanIrrigation "1" *-- "*" ProgrammeIrrigation : contient >

@enduml
```

---

## 3. Diagramme de Séquence (Sequence Diagram)
Ce diagramme détaille le flux complexe de communication entre les microservices lors de la génération d'un plan d'irrigation par IA.

```plantuml
@startuml Sequence_Planning
actor Agriculteur as User
participant "Frontend UI" as UI
participant "Kong Gateway" as Gateway
participant "Planning Service" as Planning
participant "Parcel Service" as Parcel
participant "Culture Service" as Culture
participant "Weather Service" as Weather
participant "AI Service" as AI
database "Planning DB" as DB

User -> UI : Demande de génération de plan (parcelleId)
activate UI
UI -> Gateway : POST /api/irrigation/plan/{parcelleId} (avec JWT)
activate Gateway
Gateway -> Planning : Proxy request (valide JWT)
activate Planning

Planning -> Parcel : GET /api/parcels/{parcelleId}
activate Parcel
Parcel --> Planning : ParcelleDTO (lat, lon, etc.)
deactivate Parcel

Planning -> Culture : GET /api/cultures/parcelle/{parcelleId}
activate Culture
Culture --> Planning : CultureDTO[]
deactivate Culture

Planning -> Weather : GET /api/weather/history-and-forecast?lat=...&lon=...
activate Weather
Weather --> Planning : WeatherResponseDTO (Historique 30j + Prévisions 15j)
deactivate Weather

Planning -> Planning : FeatureEngineering (Construction des vecteurs)

Planning -> AI : POST /api/ai/predict-15d (Features, Contraintes)
activate AI
AI -> AI : Prétraitement & Inférence XGBoost
AI --> Planning : Predictions_15d (Litres d'eau nécessaires par jour)
deactivate AI

Planning -> DB : Sauvegarder PlanIrrigation & ProgrammeIrrigation
activate DB
DB --> Planning : Plan Sauvegardé
deactivate DB

Planning --> Gateway : IrrigationPlanResponseDTO
deactivate Planning
Gateway --> UI : 200 OK (JSON)
deactivate Gateway

UI --> User : Affichage du planning d'irrigation sur 15 jours
deactivate UI
@enduml
```

---

## 4. Diagramme de Base de Données (Database Diagram / Modèle Physique)
Ce diagramme (ERD Physique) reflète la structure réelle des tables dans PostgreSQL, réparties entre les bases de données des différents microservices. Les clés étrangères logiques représentent les identifiants partagés sans contrainte SQL stricte entre les DBs.

```plantuml
@startuml Database_ERD
!define table(x) class x << (T,#FFAAAA) >>
hide methods

package "auth_db (PostgreSQL)" {
    table(users) {
        + id : INT [PK]
        --
        email : VARCHAR(180) [UNIQUE]
        roles : JSON
        password : VARCHAR(255)
        first_name : VARCHAR(100)
        last_name : VARCHAR(100)
        status : VARCHAR(255)
        created_at : TIMESTAMP
        updated_at : TIMESTAMP
        pin_hash : VARCHAR(255)
    }
}

package "parcels_db (PostgreSQL)" {
    table(parcelles) {
        + id : BIGINT [PK]
        --
        nom : VARCHAR(255)
        surface_ha : DOUBLE PRECISION
        densite_arbres_ha : INT
        date_plantation : DATE
        profondeur_racines_cm : INT
        latitude : DOUBLE PRECISION
        longitude : DOUBLE PRECISION
        adresse : VARCHAR(255)
        type_sol : VARCHAR(255)
        statut : VARCHAR(255)
        user_id : VARCHAR(255)
        created_at : TIMESTAMP
    }
}

package "cultures_db (PostgreSQL)" {
    table(cultures) {
        + id : BIGINT [PK]
        --
        parcelle_id : BIGINT
        type_agrume : VARCHAR(20)
        saison : VARCHAR(15)
        stade_phenologique : VARCHAR(20)
        kc_culture : DOUBLE PRECISION
        user_id : VARCHAR(255)
        created_at : TIMESTAMP
    }
    
    table(irrigations) {
        + id : BIGINT [PK]
        --
        culture_id : BIGINT [FK]
        date_irrigation : DATE
        quantite_eau_mm : DECIMAL
        duree_minutes : INT
    }
    
    table(interventions) {
        + id : BIGINT [PK]
        --
        culture_id : BIGINT [FK]
        date_intervention : DATE
        type_intervention : VARCHAR(50)
        produit_utilise : VARCHAR(200)
    }
    
    table(observations) {
        + id : BIGINT [PK]
        --
        culture_id : BIGINT [FK]
        date_observation : DATE
        type_observation : VARCHAR(50)
        temperature_relevee : DECIMAL
    }
    
    table(recoltes) {
        + id : BIGINT [PK]
        --
        culture_id : BIGINT [FK]
        date_recolte : DATE
        quantite_recoltee : DECIMAL
        qualite : VARCHAR(50)
    }
    
    table(alertes) {
        + id : BIGINT [PK]
        --
        culture_id : BIGINT [FK]
        type_alerte : VARCHAR(50)
        severite : VARCHAR(20)
        message : TEXT
    }
}

package "planning_db (PostgreSQL)" {
    table(plan_irrigation) {
        + id : BIGINT [PK]
        --
        parcelle_id : BIGINT
        cree_le : TIMESTAMP
        total_eau_litres : DOUBLE PRECISION
    }
    
    table(programme_irrigation) {
        + id : BIGINT [PK]
        --
        plan_irrigation_id : BIGINT [FK]
        date_irrigation : DATE
        eau_litres : DOUBLE PRECISION
    }
}

' Relations intra-DB
cultures "1" -- "*" irrigations
cultures "1" -- "*" interventions
cultures "1" -- "*" observations
cultures "1" -- "*" recoltes
cultures "1" -- "*" alertes
plan_irrigation "1" -- "*" programme_irrigation

' Relations inter-DB (Virtuelles)
users::email .. parcelles::user_id : "userId"
users::email .. cultures::user_id : "userId"
parcelles::id .. cultures::parcelle_id : "parcelleId"
parcelles::id .. plan_irrigation::parcelle_id : "parcelleId"

@enduml
```

---

## 5. Diagramme Relationnel (Modèle Logique de Données)
Ce diagramme représente le modèle relationnel abstrait (MLD), en se concentrant sur les clés (PK/FK) et les multiplicités entre les concepts majeurs du projet.

```plantuml
@startuml Relational_Diagram
hide empty members
skinparam linetype ortho

entity "User" as user {
  * **id** : int <<PK>>
  --
  email : varchar
  password : varchar
  roles : json
  first_name : varchar
  last_name : varchar
}

entity "Parcelle" as parcelle {
  * **id** : bigint <<PK>>
  --
  nom : varchar
  surface_ha : double
  latitude : double
  longitude : double
  user_id : varchar <<FK logique>>
}

entity "Culture" as culture {
  * **id** : bigint <<PK>>
  --
  parcelle_id : bigint <<FK logique>>
  type_agrume : varchar
  kc_culture : double
  user_id : varchar <<FK logique>>
}

entity "Irrigation" as irrigation {
  * **id** : bigint <<PK>>
  --
  culture_id : bigint <<FK>>
  date_irrigation : date
  quantite_eau_mm : decimal
}

entity "PlanIrrigation" as plan {
  * **id** : bigint <<PK>>
  --
  parcelle_id : bigint <<FK logique>>
  cree_le : timestamp
  total_eau_litres : double
}

entity "ProgrammeIrrigation" as prog {
  * **id** : bigint <<PK>>
  --
  plan_irrigation_id : bigint <<FK>>
  date_irrigation : date
  eau_litres : double
}

user ||..o{ parcelle : "possède"
user ||..o{ culture : "gère"
parcelle ||..o{ culture : "accueille"
parcelle ||..o{ plan : "concerne"
culture ||--o{ irrigation : "reçoit"
plan ||--o{ prog : "détaille"

@enduml
```
