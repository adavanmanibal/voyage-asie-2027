# DESIGN — Asie 2027

Le voyage est dessiné comme **une ligne de transport**, dans l'esprit des plans de ligne du métro de Hong Kong (MTR) et de Taipei (MRT) : un carreau de quai clair, une encre presque noire et trois couleurs de ligne qui ont chacune un rôle.

Le site est pensé d'abord pour le téléphone, utilisé en plein jour, dans la rue et dans les gares. Le fond est donc clair et le contraste élevé.

## Couleurs

| Rôle | Variable | Valeur |
|---|---|---|
| Fond (carreau) | `--ground` | `#eef1f0` |
| Panneaux | `--panel` | `#ffffff` |
| Encre | `--ink` | `#101417` |
| Texte secondaire | `--ink-2` / `--ink-3` | `#48525a` / `#66717a` |
| Filets | `--rule` / `--rule-strong` | `#d4dadd` / `#b9c2c7` |
| Ligne Taïwan | `--tw` (foncé `--tw-deep`) | `#d9560f` (`#a5400a`) |
| Ligne Chine | `--cn` (foncé `--cn-deep`) | `#c8102e` (`#9e0c24`) |
| Ligne Hong Kong | `--hk` (foncé `--hk-deep`) | `#0a6fb8` (`#085a95`) |
| Vols | `--flight` | `#7b868e` |
| Fait / coché | `--ok` | `#1f7a4d` |

La couleur d'un pays est toujours portée par `--lc`, défini sur le conteneur (section pays, jour, groupe de réservations, épingle de carte). Les variantes `-deep` servent de fond derrière du texte blanc, sur l'écran « chauffeur ».

## Typographie

- **Signalétique** : Barlow Semi Condensed 600/700, pour les titres, les dates, les étiquettes, les boutons et les onglets.
- **Texte** : Barlow 400 à 700, en 17 px sur téléphone.
- **Chinois** : la police système de l'appareil (PingFang, Noto Sans CJK, Microsoft YaHei).
- **Hébergement** : les polices sont hébergées avec le site (`barlow-*.woff2`), parce que Google Fonts est bloqué en Chine continentale. Pour la même raison, Leaflet est servi en local (`leaflet.js`, `leaflet.css`).

## Composants

- **Plan de ligne** (`#strip`, SVG) : une station par lieu où l'on dort.
  - Tracé plein pour le train, pointillés serrés pour le train de nuit, tirets gris avec un petit avion pour les vols.
  - Une station d'entrée dans un pays (correspondance) a un anneau noir.
  - Un repère « départ / ici / retour » se place sous la station du jour.
- **Ligne verticale des jours** : un rail coloré, un point par jour (plein = jour passé, gros point plein = aujourd'hui).
  - Un rail en pointillés après un jour indique une nuit en train.
  - Chaque jour se déplie au toucher.
- **Étapes** : un numéro dans un rond, l'adresse en chinois, puis des pastilles d'action (« Montrer au chauffeur », Carte, Google Maps, Plans).
- **Écran chauffeur** : une fenêtre plein écran (`<dialog>`) dans la couleur foncée du pays, avec l'adresse en très gros caractères.
- **Réservations** : des listes groupées par pays, avec une case carrée qui devient verte une fois cochée. L'état est enregistré dans le stockage du navigateur (`localStorage`), sous la clé `asie2027-bookings`.
- **Barre d'onglets** (téléphone) : Programme / Carte / À réserver. Une pastille sur « À réserver » donne le nombre de réservations restantes.
- **Carte** : fond Esri gris clair.
  - Les épingles sont des stations colorées par pays.
  - Les trajets ont la couleur du pays ; le type de transport se lit au tracé (plein, tirets, pointillés).

## Icônes

Toutes les icônes sont dessinées en SVG, avec le même trait de 1,75 px. Le site n'utilise ni emoji ni bibliothèque d'icônes.

## Mouvement

- Au chargement, le plan de ligne se dessine.
- Les jours se déplient avec une courbe d'accélération exponentielle.
- Les animations sont désactivées quand le téléphone demande moins d'animations.

## Hors connexion

`sw.js` sert d'abord la version en ligne et garde une copie de secours en cache. Il garde aussi jusqu'à 600 morceaux de carte déjà consultés.
