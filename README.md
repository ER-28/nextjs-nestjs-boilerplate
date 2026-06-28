# Monorepo Template

A full-stack monorepo template with NestJS backend and Next.js frontend using Turborepo and pnpm.

## Quick start

```bash
# Run the interactive setup wizard
./init.sh

# Or pass options directly
./init.sh my-project single-tenant gridfs none true
```

Options: `auth` (single-tenant|multi-tenant|none), `storage` (gridfs|minio|redis|none), `cache` (redis|none), `includeFrontend` (true|false).

## Structure

```
apps/
  backend/   — NestJS API (MongoDB, JWT auth, role-based access)
  frontend/  — Next.js app (shadcn/ui, React Query, auth)
```

## Development

```bash
docker compose up -d     # Start MongoDB (and optional MinIO/Redis)
pnpm dev                 # Start all apps in dev mode
```

- **Backend:** http://localhost:3001 (API docs at `/api`)
- **Frontend:** http://localhost:3000

## Features

- JWT authentication (signup/login) with optional multi-tenant
- Role-based authorization (Member, Contributor, Moderator, Admin, SuperAdmin)
- User management
- File uploads via GridFS / MinIO / Redis
- Swagger API docs at `/api`
- Docker compose for MongoDB, Mongo Express, MinIO, Redis
- CI with GitHub Actions

## Custom generators

```bash
pnpm gen:new      # Re-run project setup wizard
pnpm gen:module   # Scaffold a new CRUD module
```
