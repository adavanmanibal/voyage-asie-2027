# Asie 2027 — carnet de route interactif

Site statique (HTML/CSS/JS + Leaflet) qui présente le voyage jour par jour : carte, dates, nuits, trajets et réservations.

## Fichiers

- `index.html` : la page
- `style.css` : le style
- `app.js` : la logique (carte, frise, réservations)
- `trip.js` : **toutes les données du voyage** — c'est le seul fichier à modifier

## Modifier les dates

Dans `trip.js`, changer `date` sur chaque jour (`J0` à `J22`) ainsi que `departure`, `returnDate`, et `from` / `to` des pays.

## Pays

Taïwan (`tw`), Chine (`cn`) et Hong Kong (`hk`) sont tous en `status: "planned"`. Un pays en `"soon"` s'affiche dans « La suite du voyage ».
Modes de trajet : `hsr` (TGV), `train`, `night` (train de nuit), `bus`, `plane`. Pour une nuit en train, mettre `"sleep": "Train de nuit"`.

## Mise en ligne

GitHub Pages : Settings → Pages → Deploy from a branch → `main` / root.

Après une modification, augmenter le numéro `?v=` dans `index.html` pour que les navigateurs rechargent les fichiers.
