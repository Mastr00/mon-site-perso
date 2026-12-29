# MMSA.app

**Le carnet de projets de Mehdi Mamdouh, élève ingénieur en électronique et systèmes embarqués à Polytech Nice Sophia.**

J’y documente mes prototypes avec des photos, les composants utilisés et les problèmes rencontrés en cours de route.

[Visiter le portfolio](https://mmsa.app/) · [Voir les projets](https://mmsa.app/portfolio) · [Consulter le CV](https://mmsa.app/cv) · [Me contacter](https://mmsa.app/contact)

[![La CI sur main](https://github.com/Mastr00/mon-site-perso/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Mastr00/mon-site-perso/actions/workflows/ci.yml)

[![L’accueil du portfolio sur fond bleu marine, avec un dessin par projet reliés entre eux par trois fils de couleur](docs/images/accueil.webp)](https://mmsa.app/)

## Projets à découvrir

| Projet                                                             | Montage                                                                                                |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| [TrailNav GPS](https://mmsa.app/projects/trail-gps)                | Un compteur GPS pour le vélo et le trail, avec écran TFT, boussole et stockage sur carte microSD.      |
| [Station météo connectée](https://mmsa.app/projects/esp32-weather) | Une station sur ESP32-S3 qui mesure la température, l’humidité et la pression, avec un écran TFT.      |
| [IA-Cam](https://mmsa.app/projects/ia-cam)                         | Une caméra sur servomoteurs qui suit un visage à l’aide d’OpenCV.                                      |

## Ce que fait le site

Chaque projet a sa fiche : l’idée de départ, les problèmes rencontrés, la solution et le matériel utilisé. Une fiche peut aussi contenir une vidéo, un schéma électronique et des chiffres clés. Tout existe en français et en anglais, y compris le CV en PDF.

Le site montre aussi un peu qui je suis. Chaque projet a son dessin, relié aux autres par trois fils électriques. Je me cache aussi en pixel art dans les pages : je soude dans mon atelier, je visse une ampoule ou je cherche la page 404 à la lampe torche.

## Comment ça marche

Le site est construit avec **Next.js**, **React** et **TypeScript**. Les projets sont enregistrés dans une base **Supabase** et le site est hébergé sur **Vercel**.

```mermaid
flowchart LR
  A[Tableau de bord] -->|brouillon ou publication| B[(Supabase)]
  B -->|projets publiés| C[Pages préparées à l’avance]
  C --> D[Visiteurs]
```

**Les projets ne sont pas écrits dans le code.** Je les ajoute depuis un tableau de bord privé, ce qui me permet de corriger une fiche ou de préparer un brouillon sans remettre le site en ligne.

**Les pages sont préparées à l’avance.** Un visiteur reçoit une page déjà prête, sans attendre la base de données. Next.js la met à jour en arrière-plan, au plus une fois par minute. Un projet publié apparaît donc sans nouveau déploiement.

**Le serveur contrôle chaque modification.** La connexion passe par Auth0 et seule mon adresse donne accès au tableau de bord. Les images envoyées sont vérifiées d’après leur contenu, et pas seulement d’après le type annoncé.

**Les dessins sont du code.** Ce sont des SVG composés de formes simples, donc légers et nets à toutes les tailles. Un nouveau projet reçoit automatiquement un dessin de carte électronique en attendant le sien.

**Le personnage est écrit pixel par pixel.** Dans le code, chaque lettre correspond à une couleur. Le CSS anime ensuite les scènes, sans vidéo ni GIF. Elles restent immobiles si le visiteur a réduit les animations sur son appareil.

**Chaque changement est vérifié.** GitHub Actions contrôle le code, les types, les tests et la construction du site à chaque envoi sur la branche principale.

## Où se trouve quoi

| Dossier                | Contenu                                             |
| ---------------------- | --------------------------------------------------- |
| `pages/`               | Les pages du site et les routes du serveur          |
| `components/drawings/` | Les dessins des projets et le logo                  |
| `components/pixel/`    | Le personnage et ses scènes animées                 |
| `components/projects/` | Les cartes et les fiches des projets                |
| `components/dashboard/`| Le tableau de bord                                  |
| `lib/`                 | L’accès aux données et les contrôles côté serveur   |
| `locales/`             | Les textes en français et en anglais                |
| `styles/`              | L’apparence du site, les animations et l’impression |

## Licence

**© Mehdi Mamdouh. Tous droits réservés.**

Ce dépôt est public pour montrer mon travail, mais ce n’est pas un projet open source. Le code, les textes, les dessins, le personnage, les photos et les CV ne peuvent pas être réutilisés, modifiés ou redistribués sans mon accord écrit. Les conditions complètes sont dans le fichier [LICENSE](LICENSE).

Une question ou une demande d’autorisation ? [Écrivez-moi](https://mmsa.app/contact).

*This repository is public for viewing only. It is not open source: no reuse, modification or redistribution without written permission. See [LICENSE](LICENSE).*
