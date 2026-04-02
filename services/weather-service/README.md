# Weather Service

Microservice pour la gestion des données météo dans un système d'irrigation intelligent.

## Technologies
- Java 21
- Spring Boot 3.2.3
- Redis (Cache)
- Open-Meteo API
- Docker

## Fonctionnalités
- Récupération de l'historique météo (30 jours par défaut)
- Récupération des prévisions météo (15 jours par défaut)
- Agrégation des données horaires en données journalières (Humidité)
- Mise en cache Redis des résultats (TTL configurable)
- Validation des entrées et gestion centralisée des erreurs

## Installation et Lancement

### Prérequis
- Java 21
- Maven
- Redis (ou Docker)

### Lancement local
1. Lancer Redis :
   ```bash
   docker run -d --name redis -p 6379:6379 redis:alpine
   ```
2. Lancer l'application :
   ```bash
   mvn spring-boot:run
   ```

### Docker
```bash
docker build -t weather-service .
docker run -p 8085:8085 --name weather-service weather-service
```

## API Endpoint
`GET /weather/timeseries?lat={lat}&lon={lon}&historyDays={days}&forecastDays={days}`

### Test avec PowerShell (Windows)
Il est important d'utiliser des guillemets autour de l'URL dans PowerShell à cause des caractères `&` :
```powershell
Invoke-RestMethod -Uri "http://localhost:8085/weather/timeseries?lat=34.68&lon=-1.91&historyDays=30&forecastDays=15"
```

### Test avec cURL
```bash
curl "http://localhost:8085/weather/timeseries?lat=34.68&lon=-1.91&historyDays=30&forecastDays=15"
```

## Exemple de réponse JSON
```json
{
  "latitude": 34.68,
  "longitude": -1.91,
  "history": [
    {
      "date": "2026-02-01",
      "temperature_2m": 21.3,
      "relativehumidity_2m": 60.5,
      "precipitation": 0.0,
      "windspeed_10m": 3.2
    }
  ],
  "forecast": [
    {
      "date": "2026-03-01",
      "temperature_2m": 23.1,
      "relativehumidity_2m": 55.2,
      "precipitation": 0.0,
      "windspeed_10m": 4.1
    }
  ]
}
```
