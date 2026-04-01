# ── Stage 1 : Build ──
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# Copy Maven wrapper and pom
COPY pom.xml . 
COPY .mvn .mvn
COPY mvnw mvnw.cmd ./

# Download dependencies
RUN mvn dependency:go-offline -B

# Copy source code
COPY src ./src

# Build the project
RUN mvn clean package -DskipTests -B

# ── Stage 2 : Run ──
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Copy built jar
COPY --from=build /app/target/*.jar app.jar

# Expose backend port
EXPOSE 8082

# Run the Spring Boot app
# Force Spring Boot to listen on 0.0.0.0
ENTRYPOINT ["java", "-Dserver.address=0.0.0.0", "-jar", "app.jar"]