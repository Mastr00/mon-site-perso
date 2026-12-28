# MMSA.app

**Le carnet de projets de Mehdi Mamdouh, élève ingénieur en électronique et systèmes embarqués à Polytech Nice Sophia.**

Du premier montage au code source, j’y documente mes prototypes avec des photos, les composants utilisés et les problèmes rencontrés en cours de route.

[Visiter le portfolio](https://mmsa.app/) · [Voir les projets](https://mmsa.app/portfolio) · [Consulter le CV](https://mmsa.app/cv) · [Me contacter](https://mmsa.app/contact)

[![La CI sur main](https://github.com/Mastr00/mon-site-perso/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Mastr00/mon-site-perso/actions/workflows/ci.yml)

[![L’accueil du portfolio sur fond bleu marine, avec un dessin par projet reliés entre eux par trois fils de couleur](docs/images/accueil.webp)](https://mmsa.app/)

## Projets à découvrir

| Projet                                                             | Montage                                                                                                |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| [TrailNav GPS](https://mmsa.app/projects/trail-gps)                | Un compteur GPS pour le vélo et le trail, avec écran TFT, boussole et stockage sur carte microSD.      |
| [Station météo connectée](https://mmsa.app/projects/esp32-weather) | Une station sur ESP32-S3 qui mesure la température et l’humidité, avec un écran OLED et un module GPS. |
| [IA-Cam](https://mmsa.app/projects/ia-cam)                         | Une caméra sur servomoteurs qui suit un visage à l’aide d’OpenCV.                                      |

Le site est disponible en français et en anglais. Les fiches peuvent inclure une vidéo ou un GIF, un schéma électronique et des chiffres clés. Le CV se télécharge en PDF dans les deux langues.

## Lancer le site en local

Installez **Node.js 20, 22 ou 24** et npm.

```bash
git clone https://github.com/Mastr00/mon-site-perso.git
cd mon-site-perso
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000). L’interface et le CV sont accessibles dès le premier lancement. Le catalogue se remplit une fois la connexion à Supabase configurée.

### Connecter les services

Copiez [`.env.example`](.env.example) en `.env.local`, renseignez les variables correspondant aux services utilisés, puis redémarrez le serveur.

| Service                          | Configuration                                                                                                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Supabase · Catalogue**         | Renseignez `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Le site lit les lignes publiées de la table `public.projects`.                                                                |
| **Supabase · Édition et images** | Renseignez `SUPABASE_SERVICE_ROLE_KEY` côté serveur et configurez le bucket public `project-images`.                                                                                                    |
| **Auth0 · Connexion**            | Renseignez les variables `AUTH0_*` et `ADMIN_EMAIL`. En local, ajoutez `http://localhost:3000/api/auth/callback` aux **Allowed Callback URLs** et `http://localhost:3000/` aux **Allowed Logout URLs**. |
| **Formspree · Contact**          | Pour utiliser votre propre formulaire, remplacez l’identifiant dans [`pages/contact.tsx`](pages/contact.tsx).                                                                                           |

Sur une nouvelle base, préparez d’abord la table `public.projects` d’après le [modèle de données](lib/server/projectRows.ts) et configurez ses politiques d’accès. La [migration des médias](supabase/migrations/20261205_project_media.sql) ajoute les colonnes pour la vidéo, le schéma et les chiffres clés à cette table.

### Gérer les projets

Le logo du pied de page ouvre la connexion. Le tableau de bord permet de créer un brouillon, de choisir son ordre d’affichage, de renseigner la fiche dans les deux langues et de la publier. Un nouveau projet reçoit automatiquement un dessin de carte électronique. Pour lui donner son propre dessin, ajoutez-le dans [`projectDrawings.tsx`](components/drawings/projectDrawings.tsx) avec le même identifiant.

Les chiffres clés se saisissent à raison d’une ligne par mesure.

```text
12 h | Autonomie | Battery life
```

## Se repérer dans le code

Le site utilise **Next.js 15** (Pages Router), **React 18**, **TypeScript 6** et **Tailwind CSS 3**. Next.js régénère les pages publiques de projets en arrière-plan, avec un intervalle de 60 secondes pour les données du catalogue.

```text
pages/                 Pages publiques et routes API
components/drawings/   Dessins des projets et logo
components/layout/     Navigation, pied de page et SEO
components/projects/   Cartes, fiches et affichage des médias
components/dashboard/  Liste, éditeur et requêtes du tableau de bord
lib/projects/         Types, catégories et traitement des liens médias
lib/server/           Accès à Supabase, conversion des données et accès admin
locales/              Textes français et anglais
styles/               Thème, styles par page et impression du CV
public/               Photos, icônes et CV téléchargeables
supabase/migrations/  Évolutions du schéma
```

## Vérifier et déployer

| Commande                         | Utilisation                                          |
| -------------------------------- | ---------------------------------------------------- |
| `npm run lint`                   | Vérifier le code avec ESLint.                        |
| `npx tsc --noEmit`               | Vérifier les types TypeScript.                       |
| `npm test`                       | Lancer les tests Vitest.                             |
| `npm run format:check`           | Vérifier la mise en forme avec Prettier.             |
| `npm run build` puis `npm start` | Générer et servir la version de production en local. |

[GitHub Actions](.github/workflows/ci.yml) exécute le lint, la vérification des types, les tests et le build sur les pushes et les pull requests vers `main`. Les pushes sur `main` déclenchent le déploiement de [mmsa.app](https://mmsa.app/) sur Vercel.

Pour toute demande concernant le portfolio, ses textes ou ses photos, utilisez la [page de contact](https://mmsa.app/contact).
