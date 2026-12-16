# Clarté — gestionnaire de tâches MERN

Application complète en français avec authentification JWT par cookie HTTP-only, relation utilisateur–tâches, CRUD, interface React responsive et tests automatisés.

## Architecture

- `frontend/` : React 19, TypeScript, Vite, Fluent UI v9.
- `backend/` : Express 5, TypeScript, Mongoose, Zod, JWT.
- MongoDB : utilisateurs et tâches ; chaque tâche appartient à un utilisateur.
- `docs/prompts/` : trace réelle des demandes et réponses de génération.
- `docs/screenshots/` : note explicite sur l’absence de captures automatisées.

## Prérequis

- Node.js 24+ et npm 11+
- Docker Desktop ou MongoDB local

## Installation

```bash
npm run install:all
cp backend/.env.example backend/.env
```

Modifier `JWT_SECRET` dans `backend/.env` avant toute utilisation réelle.

## Lancement

Avec Docker :

```bash
docker compose up -d mongodb
npm --prefix backend run dev
npm --prefix frontend run dev
```

Application : `http://localhost:5173`  
API : `http://localhost:4000`

Sans Docker, lancer MongoDB localement puis utiliser `MONGODB_URI` dans `backend/.env`.

## Tests et build

```bash
npm test
npm run build
```

Les tests backend utilisent MongoDB en mémoire et couvrent notamment :
- accès sans token : `401` ;
- token invalide : `401` ;
- inscription, connexion, session courante ;
- création, lecture, mise à jour, suppression ;
- interdiction d’accès à la tâche d’un autre utilisateur.

Les tests frontend vérifient le contrat HTTP du client API.

## API

| Méthode | Route | Auth | Description |
|---|---|---:|---|
| GET | `/api/health` | Non | État de l’API et MongoDB |
| POST | `/api/auth/register` | Non | Inscription |
| POST | `/api/auth/login` | Non | Connexion |
| POST | `/api/auth/logout` | Non | Déconnexion |
| GET | `/api/auth/me` | Oui | Utilisateur courant |
| GET | `/api/tasks` | Oui | Liste personnelle |
| POST | `/api/tasks` | Oui | Création |
| GET | `/api/tasks/:id` | Oui | Détail |
| PATCH | `/api/tasks/:id` | Oui | Modification |
| DELETE | `/api/tasks/:id` | Oui | Suppression |

## Sécurité

- Mot de passe hashé avec bcrypt (12 tours).
- JWT signé, stocké dans un cookie `HttpOnly`, `SameSite=Lax`.
- Toutes les routes de tâches vérifient l’utilisateur propriétaire.
- Validation des entrées avec Zod.
- Limite JSON de 100 Ko.
- Aucun secret versionné.

## Variables d’environnement

Voir `backend/.env.example`. En production, configurer `JWT_SECRET`, `MONGODB_URI`, `FRONTEND_ORIGIN` et `NODE_ENV=production`.
