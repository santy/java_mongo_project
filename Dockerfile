FROM eclipse-temurin:11-jdk

WORKDIR /app

COPY target/users-api-1.0.0.jar app.jar

EXPOSE 8080

CMD ["java", "-jar", "app.jar"]
