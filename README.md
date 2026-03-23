# Boilerplate Auth React Node (Fastify)

This is a production-ready boilerplate for an authentication system using React (Vite) and Node.js (Fastify).

## Tech Stack

### Backend
- **Framework**: Fastify (ES Modules)
- **Database**: PostgreSQL
- **Caching**: Redis
- **Auth**: JWT (@fastify/jwt)
- **Validation**: AJV (JSON Schema)
- **Logging**: Winston (mapped to Pino interface)
- **Security**: @fastify/helmet, @fastify/cors, @fastify/rate-limit

### Frontend
- **Framework**: React (Vite)
- **Styling**: Styled Components
- **Routing**: React Router
- **API**: Axios

## Getting Started

### Prerequisites
- Node.js (Latest LTS)
- Docker & Docker Compose

### Step 1: Infrastructure
Start PostgreSQL and Redis using Docker:
```bash
docker-compose up -d
```

### Step 2: Backend Setup
```bash
cd server
npm install
cp ../.env.example .env
npm run migrate:up
npm run dev
```

### Step 3: Frontend Setup
```bash
cd client
npm install
npm run dev
```

## Features
- User Signup & Login with Bcrypt hashing.
- JWT-based authentication.
- Protected routes on both Frontend and Backend.
- Custom logging system following project rules.
- Schema-based validation for all API endpoints.
