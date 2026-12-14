# Asie 2027 — carnet de route interactif

Site statique (HTML/CSS/JS + Leaflet) qui présente le voyage jour par jour : carte, dates, nuits, trajets et réservations.

## Fichiers

- `index.html` : la page
- `style.css` : le style (voir `DESIGN.md` pour les couleurs, les polices et les composants)
- `app.js` : la logique (plan de ligne, jours, carte, écran chauffeur, réservations)
- `trip.js` : **toutes les données du voyage** — c'est le seul fichier à modifier
- `sw.js` : garde le site consultable sans réseau
- `leaflet.js`, `leaflet.css`, `barlow-*.woff2` : carte et polices hébergées ici, car Google Fonts et unpkg sont bloqués en Chine

## Modifier les dates

Dans `trip.js`, changer `date` sur chaque jour (`J0` à `J22`) ainsi que `departure`, `returnDate`, et `from` / `to` des pays.

## Pays

Taïwan (`tw`), Chine (`cn`) et Hong Kong (`hk`) sont tous en `status: "planned"`. Chaque pays a sa couleur de ligne (`--tw`, `--cn`, `--hk` dans `style.css`).
Le bouton « Montrer au chauffeur » apparaît sur chaque étape dont l'`address` contient des caractères chinois.
Modes de trajet : `hsr` (TGV), `train`, `night` (train de nuit), `bus`, `plane`. Pour une nuit en train, mettre `"sleep": "Train de nuit"`.

## Mise en ligne

GitHub Pages : Settings → Pages → Deploy from a branch → `main` / root.

Après une modification, augmenter le numéro `?v=` dans `index.html` **et** dans `sw.js` (ainsi que `CACHE`) pour que les téléphones rechargent les fichiers.

Pour tester un jour précis du voyage : ajouter `?date=2027-03-20` à l'adresse.
