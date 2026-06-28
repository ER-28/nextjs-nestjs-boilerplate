---
to: README.md
force: true
---
# <%= projectName %>

A modern full-stack application built with:
- **Backend:** NestJS + MongoDB (Mongoose) + JWT
- **Frontend:** Next.js + Tailwind CSS + shadcn/ui
<% if (hasAuth) { -%>
- **Auth:** JWT-based authentication<% if (isMultiTenant) { %> with multi-tenant support<% } %>
<% } -%>
<% if (hasFileStorage) { -%>
- **File storage:** <%= fileStorage === 'gridfs' ? 'GridFS (MongoDB)' : fileStorage === 'minio' ? 'MinIO (S3-compatible)' : 'Redis' %>
<% } -%>
- **Monorepo:** Turborepo + pnpm

## Prerequisites

- Node.js >= 18
- pnpm >= 9
- Docker (for MongoDB<% if (hasRedis) { %>, Redis<% } %><% if (isMinIO) { %>, MinIO<% } %>)

## Getting started

```bash
# Copy environment files
cp .env.example .env
cp apps/backend/.env.example apps/backend/.env

# Start infrastructure
docker compose up -d

# Install dependencies
pnpm install

# Run dev servers
pnpm dev
```

## Structure

```
apps/
  backend/   — NestJS API server (port 3001)
  frontend/  — Next.js app (port 3000)
```

## API docs

Available at [http://localhost:3001/api](http://localhost:3001/api) when the backend is running.
