# Integration plan

## Backend
- Folder: `backend`
- Run: `npm run dev`
- Port: 4000
- Build: `npm run build`
- Health: `GET /api/health`
- Environment: `MONGODB_URI`, `JWT_SECRET`, `FRONTEND_ORIGIN`, `NODE_ENV`

## Frontend
- Folder: `frontend`
- Build: `npm run build`
- Dev: `npm run dev`
- API seam: `src/api/client.ts`
- Mock files: none; live API client is already wired
- Vite: host enabled, allowed hosts enabled, dynamic port

## API routes
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:id`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Database
- Type: MongoDB
- Models: `backend/src/models/User.ts`, `backend/src/models/Task.ts`
- Relation: `Task.owner` references `User`
- Migration tool: none; Mongoose schema is applied by the application
- Connection: `MONGODB_URI`
- Requirement: no seed data

## Shared types
- Frontend types: `frontend/src/types/index.ts`
- API contracts are represented by typed request/response helpers in `frontend/src/api/client.ts`

## Services
- Essential: MongoDB, API, frontend
- Enhancement: Docker Compose local MongoDB
