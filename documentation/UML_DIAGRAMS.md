# Analyse Système & Diagrammes UML IrriClim

Après analyse approfondie des microservices, voici les diagrammes UML corrigés incluant les fonctions (méthodes) principales pour chaque classe.

---

## 1. Diagramme de Contexte (System Context)
Ce diagramme montre l'écosystème technique et le rôle de chaque service.

```plantuml
@startuml Context_Diagram
!include <C4/C4_Context>

LAYOUT_WITH_LEGEND()

Person(user, "Agriculteur", "Gère ses parcelles, ses cultures et génère ses prédictions d'irrigation.")
System(gateway, "Kong API Gateway", "Routage, Sécurité (CORS), Rate Limiting.")

System_Boundary(irriclim, "Plateforme IrriClim") {
    System(auth, "Auth Service (Symfony)", "Gestion des identités et tokens JWT.")
    System(parcel, "Parcel Service (Java)", "Gestion des données géographiques et du sol.")
    System(culture, "Culture Service (Java)", "Gestion du cycle de vie des agrumes.")
    System(weather, "Weather Service (Java)", "Abstraction des APIs météo externes.")
    System(planning, "Planning Service (Java)", "Orchestrateur et stockage des plans générés.")
    System(ai, "AI Service (Python)", "Moteur de prédiction par Machine Learning.")
}

System_Ext(meteo, "Open-Meteo", "Source de données météorologiques.")

Rel(user, gateway, "HTTPS/JSON")
Rel(gateway, auth, "Authentification")
Rel(gateway, parcel, "Gestion Parcelles")
Rel(gateway, culture, "Gestion Cultures")
Rel(gateway, planning, "Planification")

Rel(planning, parcel, "Récupération Coordonnées")
Rel(planning, culture, "Récupération Kc/Stade")
Rel(planning, weather, "Récupération Historique/Prévision")
Rel(planning, ai, "Calcul volume d'eau (Predict)")

Rel(weather, meteo, "Appel REST")
@enduml
```

---

## 2. Diagramme de Classes (avec Fonctions)
Ce diagramme détaille les attributs et les méthodes clés identifiées dans le code.

```plantuml
@startuml Class_Diagram_Detailed
skinparam classAttributeIconSize 0
skinparam linetype ortho

package "Auth Service" {
    class AuthController {
        + login(credentials) : JWT
        + register(userDTO) : User
        + me(token) : User
    }
}

package "Parcel Service" {
    class ParcelleController {
        + recupererToutesParcelles(token) : List<Parcelle>
        + recupererParcelleParId(id, token) : Parcelle
        + creerParcelle(parcelleDTO, token) : Parcelle
        + modifierParcelle(id, parcelleDTO, token) : Parcelle
        + supprimerParcelle(id, token) : void
        + recupererStatistiques(token) : Stats
    }
}

package "Culture Service" {
    class CultureController {
        + getCulturesByParcelId(parcelId, token) : List<Culture>
        + creerCulture(cultureDTO, token) : Culture
        + modifierCulture(id, cultureDTO, token) : Culture
        + supprimerCulture(id, token) : void
    }
}

package "Weather Service" {
    class WeatherController {
        + getTimeseries(lat, lon, hist, fore) : WeatherData
    }
}

package "Planning Service" {
    class PlanningController {
        + genererPlanning(parcelId, token) : Plan
        + consulterHistorique(parcelId, token) : List<Plan>
    }
    
    class FeatureEngineeringService {
        + buildFeatures(parcel, culture, weather) : List<Feature>
    }
}

package "AI Service" {
    class AIController {
        + predict_15d(request) : Predictions
    }
}

'' Relations
AuthController ..> ParcelleController : "Secures via JWT"
PlanningController --> ParcelleController : "fetch Parcel"
PlanningController --> CultureController : "fetch Culture"
PlanningController --> WeatherController : "fetch Weather"
PlanningController --> AIController : "request Inference"
PlanningController ..> FeatureEngineeringService : "uses"

@enduml
```

---

## 3. Diagramme de Base de Données (ERD Final)
Modèle physique des données à travers les différentes bases PostgreSQL.

```plantuml
@startuml Database_ERD_Final
!define table(x) class x << (T,#FFAAAA) >>

package "auth_db" {
    table(users) {
        + id : INT (PK)
        --
        email : VARCHAR (Unique)
        password : VARCHAR
        roles : JSON
    }
}

package "parcels_db" {
    table(parcelles) {
        + id : BIGINT (PK)
        --
        nom : VARCHAR
        surface_ha : DOUBLE
        latitude : DOUBLE
        longitude : DOUBLE
        profondeur_racines_cm : INT
        user_id : VARCHAR (FK)
    }
}

package "cultures_db" {
    table(cultures) {
        + id : BIGINT (PK)
        --
        parcelle_id : BIGINT
        type_agrume : VARCHAR
        kc_culture : DOUBLE
        stade_phenologique : VARCHAR
        user_id : VARCHAR
    }
}

package "planning_db" {
    table(plan_irrigation) {
        + id : BIGINT (PK)
        --
        parcelle_id : BIGINT
        total_eau_litres : DOUBLE
        cree_le : TIMESTAMP
    }
    
    table(programme_irrigation) {
        + id : BIGINT (PK)
        --
        plan_id : BIGINT (FK)
        date_irrigation : DATE
        eau_litres : DOUBLE
    }
}

'' Relations inter-DB (Logiques)
users.email "1" -- "0..*" parcelles.user_id
parcelles.id "1" -- "0..*" cultures.parcelle_id
parcelles.id "1" -- "0..*" plan_irrigation.parcelle_id
plan_irrigation.id "1" *-- "0..*" programme_irrigation.plan_id

@enduml
```

---

## 4. Diagramme de Séquence (Flux Nominal)
Génération d'un plan d'irrigation avec validation du Token.

```plantuml
@startuml Sequence_Complete
actor User
participant "React UI" as UI
participant "Kong" as K
participant "Auth" as A
participant "Planning" as P
participant "Parcel" as Par
participant "Culture" as Cul
participant "Weather" as W
participant "AI" as AI

User -> UI : Clique "Générer Plan"
UI -> K : POST /api/irrigation/plan/{id} (JWT)
K -> P : Forward request

group Extraction & Validation
    P -> Par : GET /api/parcels/{id} (JWT)
    Par -> Par : Validate JWT
    Par --> P : Parcel Data (Lat/Lon)
    
    P -> Cul : GET /api/cultures/parcel/{id} (JWT)
    Cul -> Cul : Validate JWT
    Cul --> P : Culture Data (Kc/Stage)
end

P -> W : GET /api/weather/timeseries
W --> P : Weather Data (Hist/Fore)

P -> P : Feature Engineering

P -> AI : POST /api/ai/predict-15d
AI --> P : Predictions (Liters/Day)

P -> P : Save to DB
P --> K : Plan Response
K --> UI : Display Plan
UI -> User : Affiche le tableau 15 jours
@enduml
```
