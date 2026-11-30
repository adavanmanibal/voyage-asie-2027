# Asie 2027 — carnet de route interactif

Site statique (HTML/CSS/JS + Leaflet) qui présente le voyage jour par jour : carte, dates, nuits, trajets et réservations.

## Fichiers

- `index.html` : la page
- `style.css` : le style
- `app.js` : la logique (carte, frise, réservations)
- `trip.js` : **toutes les données du voyage** — c'est le seul fichier à modifier

## Modifier les dates

Dans `trip.js`, changer `date` sur chaque jour (`J0` à `J8`) ainsi que `departure`, `returnDate`, et `from` / `to` des pays.

## Ajouter la Chine

Dans `trip.js`, le pays `cn` est déjà présent avec `status: "soon"`. Pour l'activer :

1. Passer `status` à `"planned"`.
2. Ajouter `days`, `legs`, `nights` et `bookings` sur le modèle de Taïwan (`tw`).

## Mise en ligne

GitHub Pages : Settings → Pages → Deploy from a branch → `main` / root.

Après une modification, augmenter le numéro `?v=` dans `index.html` pour que les navigateurs rechargent les fichiers.
