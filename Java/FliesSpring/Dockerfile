# שלב 1: בניית האפליקציה (Build Stage)
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app

# 1. העתקת קובץ ה-pom והורדת התלויות מראש (בשביל Docker Cache יעיל)
COPY pom.xml .
RUN mvn dependency:go-offline -B

# 2. העתקת קוד המקור ובניית קובץ ה-JAR
COPY src ./src
RUN mvn clean package -DskipTests

# שלב 2: הרצת האפליקציה (Run Stage)
FROM eclipse-temurin:17-jre
WORKDIR /app

# העתקת ה-JAR שנוצר בשלב הקודם (השם נגזר מה-artifactId וה-version ב-pom.xml)
COPY --from=build /app/target/FliesSpring-0.0.1-SNAPSHOT.jar app.jar

# חשיפת הפורט הדיפולטיבי של Spring Boot
EXPOSE 8080


# הרצת ה-JAR (Spring Boot כבר יודע לבד מה ה-Main Class בפנים)
CMD ["java", "-jar", "app.jar"]
