# ── Étape 1 : Construction (Build) avec Maven ──
FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app
# Copie uniquement le pom.xml pour télécharger les dépendances (mise en cache)
COPY pom.xml .
RUN mvn dependency:go-offline -B
# Copie tout le code source et compile
COPY src ./src
RUN mvn clean package -DskipTests

# ── Étape 2 : Lancement (Run) avec JRE allégé ──
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
# Récupère uniquement le .jar compilé depuis l'étape 1
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]
