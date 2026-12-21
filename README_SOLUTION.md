# EquipIT - Solution de référence

Cette version implémente le fil rouge EquipIT avec un backend Java 25 / Spring Boot 4.0 qui sert aussi l'interface web (Thymeleaf et JavaScript).

## Architecture

- `src/main/java/com/equipit/EquipitApplication.java` : démarrage Spring Boot.
- `equipment/Equipment.java` : entité JPA et transitions d'état métier.
- `equipment/EquipmentRepository.java` : accès SQLite via Spring Data.
- `equipment/EquipmentService.java` : règles d'emprunt et de retour.
- `equipment/EquipmentController.java` : contrat REST.
- `equipment/EquipmentExceptionHandler.java` : réponses d'erreur publiques.
- `equipment/EquipmentPageController.java` : sert l'interface web sur `/`.
- `src/main/resources/templates/index.html` et `src/main/resources/static/` : interface web, dont `js/equipment-api.js` appelle l'API.

## Vérification

```bash
mvn test
mvn spring-boot:run
```

L'interface s'ouvre ensuite sur `http://localhost:8080`. La validation doit être exécutée dans un environnement disposant du JDK 25 et de Maven.