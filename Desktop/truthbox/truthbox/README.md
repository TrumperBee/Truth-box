# TruthBox — Anonymous Q&A (NGL-style)

## Quickstart (local dev)
1) Install Node.js (LTS) and MongoDB Community Server.
2) Backend:
```
cd backend
cp .env.example .env
npm install
npm run dev
```
3) Frontend:
```
cd ../frontend
npm install
npm run dev
```
4) Open the frontend URL (Vite): http://localhost:5173  
5) Register a user, then share `http://localhost:5173/<your-username>` as your profile link.

## Docker
```
docker-compose up --build
```
- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- MongoDB: localhost:27017