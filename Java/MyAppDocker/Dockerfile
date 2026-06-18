#FROM ubuntu:latest
#LABEL authors="327857959"
#
#ENTRYPOINT ["top", "-b"]

FROM eclipse-temurin:17-jdk

WORKDIR /app

COPY src ./src

RUN mkdir bin && javac -d bin $(find src -name "*.java")

CMD ["java", "-cp", "bin", "org.example.Main","sara"]