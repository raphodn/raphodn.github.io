---
title: "CinéPleinAir"
date: "2026-07"
path: "/projects/cinepleinair"
parent: "projects"
excerpt: ""
# tags: ["2026"]
published: true
---

## Le projet

Envie d'une séance de cinéma sous les étoiles ? L'été, les projections en plein air sont nombreuses (festivals, mairies, associations...), mais l'information est éparpillée.

CinéPleinAir les recense au même endroit, sur une carte, pour trouver facilement les séances près de chez soi. Le site est gratuit et collaboratif : s'il manque une séance, chacun peut l'ajouter en quelques clics.

https://cinepleinair.org

![CinéPleinAir](../../images/project-cinepleinair.png)

## Les données

Chaque séance est stockée dans [OpenEventDatabase](https://wiki.openstreetmap.org/wiki/OpenEventDatabase), une base de données ouverte d'événements, et rattachée à un lieu [OpenStreetMap](https://www.openstreetmap.org). Pas de backend à maintenir : les données sont ouvertes et réutilisables par d'autres.

## Le code

https://github.com/raphodn/open-air-events

- une application Vue.js 3 + Vuetify 3, installable sur mobile (PWA)
- hébergée sur Netlify

## Quelques stats

- 260 séances recensées lors de l'été 2026
