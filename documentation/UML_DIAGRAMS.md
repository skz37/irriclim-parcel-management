# Analyse Système & Diagrammes UML IrriClim

Après analyse approfondie des microservices, voici les diagrammes UML corrigés incluant les **attributs** et les **méthodes** (fonctions) détaillés pour chaque classe.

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

## 2. Diagramme de Cas d'Utilisation (Use Case Diagram)
Ce diagramme définit les fonctionnalités offertes par le système aux utilisateurs.

```plantuml
@startuml Use_Case_Diagram
left to right direction
skinparam packageStyle rectangle

actor "Agriculteur" as User
actor "Open-Meteo API" as Meteo <<System>>

rectangle "Plateforme IrriClim" {
    package "Authentification" {
        usecase "S'inscrire / Se connecter" as UC1
        usecase "Gérer son profil" as UC2
    }
    
    package "Gestion d'Exploitation" {
        usecase "Gérer les parcelles\n(CRUD)" as UC3
        usecase "Gérer les cultures" as UC4
        usecase "Visualiser les statistiques" as UC5
    }
    
    package "Planification & IA" {
        usecase "Générer un plan d'irrigation" as UC6
        usecase "Consulter l'historique des plans" as UC7
        usecase "Prédire les besoins (IA)" as UC8
    }
}

User --> UC1
User --> UC2
User --> UC3
User --> UC4
User --> UC5
User --> UC6
User --> UC7

UC6 ..> UC8 : <<include>>
UC6 -- Meteo : "Récupère données"
@enduml
```

---

## 3. Diagramme de Classes Détaillé (Attributs & Fonctions)
Ce diagramme détaille la structure interne des services.

```plantuml
@startuml Class_Diagram_Full
skinparam classAttributeIconSize 0
skinparam linetype ortho
skinparam packageStyle frame

package "Auth Service (Identity)" {
    class User {
        - Integer id
        - String email
        - String password
        - String firstName
        - String lastName
        - List<String> roles
        - UserStatus status
        + getId() : Integer
        + getEmail() : String
        + getRoles() : List
        + isActive() : boolean
    }

    class AuthController {
        + login(credentials) : ResponseEntity<JWT>
        + register(userDto) : ResponseEntity<User>
        + me(token) : ResponseEntity<User>
        + resetPassword(email) : ResponseEntity
    }
}

package "Parcel Service (GIS)" {
    class Parcelle {
        - Long id
        - String nom
        - Double surfaceHa
        - Double latitude
        - Double longitude
        - Integer profondeurRacinesCm
        - String typeSol
        - String userId
        + calculerProfondeurRacines() : void
        + getNom() : String
        + getSurfaceHa() : Double
    }

    class ParcelleController {
        + recupererToutesParcelles(token) : List<ParcelleDto>
        + recupererParcelleParId(id, token) : ParcelleDto
        + creerParcelle(dto, token) : ParcelleDto
        + modifierParcelle(id, dto, token) : ParcelleDto
        + supprimerParcelle(id, token) : void
        + recupererStatistiques(token) : Map
    }
}

package "Culture Service (Agronomy)" {
    class Culture {
        - Long id
        - Long parcelleId
        - TypeAgrume typeAgrume
        - StadePhenologique stade
        - Double kcCulture
        - String userId
        + getId() : Long
        + getKcCulture() : Double
    }

    class CultureController {
        + getCulturesByParcelId(parcelId, token) : List<CultureDto>
        + creerCulture(dto, token) : CultureDto
        + modifierCulture(id, dto, token) : CultureDto
        + supprimerCulture(id, token) : void
    }
}

package "Planning Service (Orchestrator)" {
    class PlanIrrigation {
        - Long id
        - Long parcelleId
        - Double totalEauLitres
        - LocalDateTime creeLe
        + getId() : Long
        + getTotalEauLitres() : Double
    }

    class ProgrammeIrrigation {
        - Long id
        - LocalDate dateIrrigation
        - Double eauLitres
        + getDate() : LocalDate
        + getEau() : Double
    }

    class PlanningController {
        + genererPlanning(parcelId, token) : PlanDto
        + consulterHistorique(parcelId, token) : List<PlanDto>
    }
}

package "Intelligence (AI & Weather)" {
    class AIController {
        + predict_15d(request) : Predictions
    }
    
    class WeatherController {
        + getTimeseries(lat, lon) : WeatherData
    }
}

'' Associations Logiques (via UUID/IDs)
User "1" -- "0..*" Parcelle : "possède (userId)"
User "1" -- "0..*" Culture : "gère (userId)"
Parcelle "1" -- "0..*" Culture : "contient (parcelleId)"
Parcelle "1" -- "0..*" PlanIrrigation : "planifié pour"
PlanIrrigation "1" *-- "0..*" ProgrammeIrrigation : "composé de"

'' Dépendances entre Contrôleurs
PlanningController ..> AIController : "demande inférence"
PlanningController ..> WeatherController : "demande météo"
PlanningController ..> ParcelleController : "vérifie propriété"

@enduml
```

---

## 4. Diagramme de Base de Données (ERD Final)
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
        first_name : VARCHAR
        last_name : VARCHAR
        roles : JSON
        status : VARCHAR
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
        user_id : VARCHAR (FK Logique)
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

## 5. Diagramme de Séquence (Génération de Plan)
Ce diagramme illustre le flux complexe entre les microservices.

```plantuml
@startuml Sequence_Planning
actor Agriculteur
participant "React UI" as UI
participant "Kong Gateway" as K
participant "Planning Service" as P
participant "Parcel Service" as Par
participant "Weather Service" as W
participant "AI Service (ML)" as AI

Agriculteur -> UI : Demande Planning
UI -> K : POST /api/irrigation/plan/{id} (JWT)
K -> P : Proxy request
activate P

P -> Par : GET /api/parcels/{id} (JWT)
Par -> Par : Extraire userId du JWT
Par --> P : OK (Données Parcelle)

P -> W : GET /api/weather/timeseries (Lat, Lon)
W --> P : Données Météo (Hist + Fore)

P -> P : Feature Engineering (Data Prep)

P -> AI : POST /api/ai/predict (Features)
AI --> P : [V1, V2, ..., V15] (Litres/jour)

P -> P : Créer PlanIrrigation & Programmes
P --> K : JSON (Plan Complet)
deactivate P

K --> UI : 200 OK
UI -> Agriculteur : Affiche Calendrier 15 jours
@enduml
```
