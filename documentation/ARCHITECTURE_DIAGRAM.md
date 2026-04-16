# Architecture Technique IrriClim

Voici le schéma de l'architecture de votre plateforme, utilisant le langage **Mermaid**. Vous pouvez copier ce code dans un éditeur comme [Mermaid Live Editor](https://mermaid.live/) pour générer une image haute résolution pour vos slides.

## Schéma Global (Microservices)

```mermaid
graph TD
    %% Couche Utilisateur
    User((Utilisateur)) --- Frontend[Frontend React / Vite]

    subgraph "Passerelle & Sécurité (Kong Gateway)"
        Frontend --- Kong{Kong API Gateway}
         Kong --- PluginJWT[JWT Plugin]
         Kong --- PluginRate[Rate Limiting Plugin]
    end

    subgraph "Écosystème Microservices"
        Kong --- AuthSvc[Auth Service - Symfony/PHP]
        Kong --- ParcelSvc[Parcel Service - Spring Boot/Java]
        Kong --- CultureSvc[Culture Service - Spring Boot/Java]
    end

    subgraph "Persistance des Données (PostgreSQL / Redis)"
        AuthSvc --- AuthDB[(Auth DB)]
        ParcelSvc --- ParcelDB[(Parcel DB)]
        CultureSvc --- CultureDB[(Culture DB)]
        PluginRate --- RedisCache[(Redis Cache)]
    end

    %% Styles
    style Frontend fill:#f9f,stroke:#333,stroke-width:2px
    style Kong fill:#ff9,stroke:#333,stroke-width:2px
    style AuthSvc fill:#9cf,stroke:#333
    style ParcelSvc fill:#9f9,stroke:#333
    style CultureSvc fill:#9f9,stroke:#333
```

## Points Forts à Présenter au Jury

1.  **Architecture Polyglotte** : Utilisation de **Java (Spring Boot)** pour la gestion métier lourde (Parcelles/Cultures) et **PHP (Symfony)** pour l'authentification. Cela montre votre capacité à intégrer différentes technologies.
2.  **Passerelle API (Gateway)** : Centralisation de la sécurité (JWT), du routage et de la limitation de débit (**Rate Limiting**) via **Kong**.
3.  **Isolation des Données (Multi-Tenancy)** : Isolation stricte au niveau du code (via l'email utilisateur dans le token) garantissant la confidentialité entre agriculteurs.
4.  **Conteneurisation Intégrale** : Déploiement via **Docker & Docker Compose**, assurant une portabilité totale entre le développement et la production (DevOps).
5.  **Performance & Optimisation** : Utilisation de **Redis** pour la gestion des quotas et des performances de la passerelle.

## Flux d'Authentification (Demo)
Si le jury vous demande comment fonctionne la sécurité :
1.  **Login** : Le `Auth Service` valide les identifiants et génère un token JWT signé.
2.  **Propagation** : Le `Frontend` stocke le token et l'envoie dans chaque requête (`Authorization: Bearer ...`).
3.  **Validation** : `Kong` valide la signature du token. Les microservices extraient l'email du token pour filtrer les données (`WHERE user_id = ...`).
