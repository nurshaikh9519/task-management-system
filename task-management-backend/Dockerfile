
# Stage 1: Build the Spring Boot application
# This image already contains Gradle 9.8.2 and JDK 17
FROM gradle:9.8.2-jdk17 AS build

WORKDIR /home/gradle/project

# Copy Gradle project files
COPY --chown=gradle:gradle build.gradle settings.gradle ./
COPY --chown=gradle:gradle src ./src

# Build the executable JAR using pre-installed Gradle
RUN gradle clean bootJar --no-daemon

# Copy the generated executable JAR
RUN JAR_FILE=$(find build/libs -maxdepth 1 -name '*.jar' ! -name '*-plain.jar' | head -n 1) \
    && test -n "$JAR_FILE" \
    && cp "$JAR_FILE" /tmp/app.jar


# Stage 2: Run the application
FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /tmp/app.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
