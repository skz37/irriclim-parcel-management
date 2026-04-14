# Résumé - API d'Authentification (Auth-Service)

## 📋 Vue d'ensemble

**Microservice d'authentification** pour le projet **Irriclim** (système d'irrigation et de climat).  
Ce service gère l'inscription, la connexion et l'authentification des utilisateurs via **JWT (JSON Web Tokens)**.

---

## 🎯 Objectif principal

Fournir une **API REST sécurisée** permettant aux applications frontend (React, mobile) de :
- **Inscrire** de nouveaux utilisateurs
- **Connecter** les utilisateurs existants (obtention d'un token JWT)
- **Vérifier** l'identité des utilisateurs connectés (routes protégées)

---

## 🔌 Endpoints disponibles

### 1. **POST /api/auth/register** - Inscription
- **Description** : Crée un nouveau compte utilisateur
- **Body** : `{ email, password, firstName?, lastName? }`
- **Réponses** :
  - `201 Created` : Utilisateur créé avec succès
  - `422 Unprocessable Entity` : Erreurs de validation (email invalide, mot de passe trop court, etc.)
  - `409 Conflict` : Email déjà utilisé
- **Sécurité** : Route publique (pas de token requis)

### 2. **POST /api/auth/login** - Connexion
- **Description** : Authentifie un utilisateur et retourne un token JWT
- **Body** : `{ username: "email", password: "..." }`
- **Réponses** :
  - `200 OK` : Token JWT retourné dans `{ "token": "..." }`
  - `401 Unauthorized` : Identifiants incorrects
- **Sécurité** : Route publique (pas de token requis)

### 3. **GET /api/me** - Profil utilisateur
- **Description** : Retourne les informations de l'utilisateur connecté
- **Réponses** :
  - `200 OK` : `{ email, roles, message }`
  - `401 Unauthorized` : Token manquant, invalide ou expiré
- **Sécurité** : Route protégée (requiert token JWT dans l'en-tête `Authorization: Bearer <token>`)

---

## 🏗️ Architecture technique

### Stack technologique
- **Backend** : Symfony 7.4 (PHP 8.2+)
- **Base de données** : PostgreSQL
- **Authentification** : JWT via Lexik JWT Authentication Bundle
- **ORM** : Doctrine
- **Validation** : Symfony Validator avec contraintes Assert
- **CORS** : Configuré pour autoriser `http://localhost:3000` (frontend React)

### Architecture du code (SOLID)

Le code respecte les principes **SOLID** :

1. **Single Responsibility** :
   - **`AuthService`** : Orchestration de l'inscription (vérification unicité, délégation création, persistance)
   - **`UserFactory`** : Création d'entités User (construction + hashage mot de passe)
   - **`UserRepository`** : Accès base de données (lecture + écriture)

2. **Dependency Inversion** :
   - Injection de dépendances via constructeurs
   - Dépendances sur interfaces (UserPasswordHasherInterface, etc.)

3. **Séparation des responsabilités** :
   - **DTO (`RegisterRequest`)** : Validation des données d'entrée
   - **Factory** : Création d'objets métier
   - **Repository** : Persistance
   - **Service** : Logique métier

---

## 🔐 Sécurité

- **Mots de passe** : Hashés avec Symfony PasswordHasher (algorithme auto)
- **JWT** : Tokens signés avec clés privée/publique (RSA)
- **CORS** : Configuré pour autoriser uniquement le frontend autorisé
- **Validation** : Contraintes sur email (format, longueur) et mot de passe (min. 8 caractères)
- **Routes protégées** : Vérification automatique du token JWT via Symfony Security

---

## 📊 Flux d'authentification

```
1. Inscription (POST /api/auth/register)
   └─> Validation des données (DTO)
   └─> Vérification unicité email (Repository)
   └─> Création User (Factory)
   └─> Hashage mot de passe
   └─> Sauvegarde en BDD (Repository)
   └─> Retour 201 avec données utilisateur

2. Connexion (POST /api/auth/login)
   └─> Vérification identifiants (Symfony Security)
   └─> Génération token JWT (Lexik Bundle)
   └─> Retour 200 avec token

3. Accès protégé (GET /api/me)
   └─> Vérification token JWT (Symfony Security)
   └─> Extraction utilisateur depuis token
   └─> Retour 200 avec profil utilisateur
```

---

## ✅ Points forts du projet

1. **Architecture propre** : Séparation Factory / Repository / Service
2. **SOLID respecté** : Code maintenable et extensible
3. **Validation robuste** : DTO avec contraintes Assert
4. **Sécurité** : JWT stateless, hashage mots de passe
5. **Documentation** : OpenAPI/Swagger disponible (`openapi.yaml`)
6. **Testé** : Endpoints validés via Postman (Register, Login, /api/me)

---

## 🔄 Intégration avec le frontend

- **CORS** configuré pour `http://localhost:3000`
- **Format** : Toutes les réponses en JSON
- **Authentification** : Token JWT à stocker côté frontend (localStorage) après login
- **En-têtes** : `Authorization: Bearer <token>` pour routes protégées

---

## 📝 Structure de la base de données

**Table `user`** :
- `id` (SERIAL PRIMARY KEY)
- `email` (VARCHAR 180, UNIQUE)
- `password` (VARCHAR 255, hashé)
- `first_name` (VARCHAR 100)
- `last_name` (VARCHAR 100)
- `roles` (JSON)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP, nullable)

---

## 🚀 Prochaines étapes possibles

- Ajout de tests unitaires/fonctionnels
- Rate limiting sur login/register
- Refresh token pour renouveler le JWT
- Gestion de la déconnexion (blacklist tokens)
- Intégration avec d'autres microservices (via JWT)

---

**Version** : 1.0.0  
**Date** : Février 2025
