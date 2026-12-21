# FAQ EquipIT

## Pourquoi un service ?

Le service porte les règles métier afin qu'elles soient réutilisables par HTTP et testables indépendamment du contrôleur.

## Pourquoi un DTO ?

Le DTO décrit le contrat de la requête sans exposer la structure de persistance.

## Quelle commande lance les tests ?

`mvn test` depuis la racine du backend.

## Où voir l'API ?

Après démarrage du backend, ouvrir `/swagger-ui.html`.

## Où voir l'interface ?

Après démarrage du backend, ouvrir `http://localhost:8080` : Spring Boot sert l'interface et l'API, sans client séparé.