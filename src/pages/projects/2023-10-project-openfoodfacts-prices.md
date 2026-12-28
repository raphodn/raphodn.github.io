---
title: "Open Prices"
date: "2023-10"
path: "/projects/openfoodfacts-prices"
parent: "projects"
excerpt: ""
# tags: ["2023"]
published: true
---

👉 **[prices.openfoodfacts.org](https://prices.openfoodfacts.org)**

## Le projet

Vous connaissez Open Food Facts ? C'est une base de données ouverte et collaborative pour les produits alimentaires. Il suffit de scanner le code barre pour obtenir plein d'informations sur le produit en rayon : ses ingrédients (et allergènes), son nutriscore, son type d'emballage...

![OpenFoodFacts](../../images/project-openfoodfacts-prices.png)

Mais avec l'inflation qui restreint les choix des consommateurs, comment s'assurer que le rapport qualité-prix est toujours au rendez-vous ? En stockant les prix des produits (et leur évolution dans le temps), les utilisateurs pourront faire des choix plus avisés, et reprendre la main face à certaines méthodes des industriels (guerre des prix, promotions, shrinkflation, baisse de la qualité).

J'ai lancé le projet fin 2023, et j'en suis le principal mainteneur. Il est aujourd'hui en production.

## L'IA pour accélérer la saisie

Chaque prix est accompagné d'une preuve : une photo d'étiquettes en rayon, ou un ticket de caisse. Pour éviter de tout saisir à la main, les photos passent par plusieurs modèles :

- détection des étiquettes de prix sur la photo, puis lecture de chaque étiquette (produit, prix, promotion...) pour pré-remplir les prix
- extraction des tickets de caisse (magasin, date, articles), et masquage des informations personnelles

## La gamification

Pour encourager et récompenser les contributions, plusieurs mécanismes :

- des défis, pour concentrer les contributions sur une période et une catégorie de produits (par exemple la pâte à tartiner aux noisettes, début 2025)
- des badges, pour récompenser les contributeurs qui atteignent un palier (par exemple 10 tickets de caisse ajoutés)
- des classements, général et par défi

## Les données

Les données sont ouvertes (licence ODbL), et réutilisables :

- via l'API
- via des exports quotidiens (prix, preuves, lieux, produits)
- via un [dataset sur Hugging Face](https://huggingface.co/datasets/openfoodfacts/open-prices)

## Le code

- un [backend](https://github.com/openfoodfacts/open-prices) en Python Django (Django REST Framework)
- un [frontend](https://github.com/openfoodfacts/open-prices-frontend) en Vue.js 3 + Vuetify

## La gouvernance

- une réunion hebdomadaire ouverte à tous (le jeudi, en visio), avec un ordre du jour et des notes partagés
- une [documentation](https://openfoodfacts.github.io/open-prices) (installation, API, données, IA, modération...)
- un projet hébergé par l'association Open Food Facts depuis son lancement (serveurs, coûts du cloud, animation de la communauté)
- en 2025-2026, un financement de [NLnet](https://nlnet.nl/project/OpenPrices/) (fonds NGI Zero Commons, avec le soutien de la Commission européenne), pour travailler sur 3 axes : des outils d'IA pour extraire les prix et les codes-barres des photos, des outils de modération, et la gamification
- des présentations en conférence : [State of the Map 2026](https://peertube.openstreetmap.fr/videos/watch/652f8625-39d3-4e70-9764-9a4166bc77e8?start=1m4s), [FOSDEM 2026](https://archive.fosdem.org/2026/schedule/event/CNPVJL-lightning_lightning_talks_1/), [Open Source Experience 2025](https://youtu.be/4F7PggkrTlw), [OW2'con 2025](https://youtu.be/eDCR7mo9Adw) ([liste complète](https://openfoodfacts.github.io/open-prices/community/presentations/))

## Quelques stats

Fin 2026, Open Prices c'est :

- plus de 360 000 prix, dans 129 pays et 95 devises
- plus de 140 000 preuves (photos d'étiquettes et de tickets de caisse)
- près de 9 000 utilisateurs, dont plus de 4 000 ont ajouté au moins un prix
- 19 défis et 19 badges
