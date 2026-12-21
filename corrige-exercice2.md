# Exercice 2 : API REST et intégration

## Objectif pédagogique

Structurer le backend en couches et exposer un contrat REST consommable par un client web.

## Étape 2.1 : Contrôleur

`EquipmentController` expose `GET /api/equipment`, `PUT /api/equipment/{id}/borrow` et `PUT /api/equipment/{id}/return`. Il délègue toute la logique au service.

## Étape 2.2 : Validation et erreurs

`BorrowRequest` impose des noms non vides. Les exceptions métier sont converties en réponses `404` ou `400`, sans exposer le détail interne au client.

## Étape 2.3 : Frontend

L'interface est servie par Spring Boot sur `/`. Dans `static/js/equipment-api.js`, les données simulées sont remplacées par des appels `fetch` : chargement de la liste, envoi du DTO d'emprunt, retour. Un refus `400` ou `404` est affiché à l'utilisateur.

## Étape 2.4 : Vérification

Tester les routes avec Swagger UI, puis ouvrir `http://localhost:8080` et vérifier les parcours de consultation, emprunt et retour, en français et en anglais.

## Récapitulatif

Le contrat HTTP reste volontairement limité aux opérations prévues par le projet.