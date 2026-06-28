---
to: apps/backend/.env.example
---
# Server
PORT=3001

# MongoDB
MONGODB_URI=mongodb://admin:password@localhost:27017/<%= projectName %>?authSource=admin

<% if (hasAuth) { -%>
# JWT
JWT_SECRET=change-this-secret-in-production
JWT_EXPIRES_IN=7d

# Superadmin seed
SUPER_ADMIN_EMAIL=admin@example.com
SUPER_ADMIN_PASSWORD=Admin123!
<% } -%>

<% if (isMinIO) { -%>
# MinIO
MINIO_ENDPOINT=localhost
MINIO_PORT=9000
MINIO_USE_SSL=false
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin
MINIO_BUCKET=uploads
<% } -%>

<% if (hasRedis) { -%>
# Redis
REDIS_URL=redis://localhost:6379
<% if (isRedisStorage) { -%>
REDIS_FILE_TTL=86400
<% } -%>
<% } -%>
