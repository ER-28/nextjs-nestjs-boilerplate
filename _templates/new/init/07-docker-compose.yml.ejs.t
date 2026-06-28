---
to: docker-compose.yml
---
version: '3.8'

services:
  mongodb:
    image: mongo:7
    container_name: <%= projectName %>-mongodb
    restart: unless-stopped
    ports:
      - '27017:27017'
    environment:
      MONGO_INITDB_ROOT_USERNAME: \${MONGO_INITDB_ROOT_USERNAME:-admin}
      MONGO_INITDB_ROOT_PASSWORD: \${MONGO_INITDB_ROOT_PASSWORD:-password}
      MONGO_INITDB_DATABASE: \${MONGO_DB_NAME:-<%= projectName %>}
    volumes:
      - mongodb_data:/data/db
    networks:
      - <%= projectName %>-network

  mongo-express:
    image: mongo-express:latest
    container_name: <%= projectName %>-mongo-express
    restart: unless-stopped
    ports:
      - '8081:8081'
    environment:
      ME_CONFIG_MONGODB_ADMINUSERNAME: \${MONGO_INITDB_ROOT_USERNAME:-admin}
      ME_CONFIG_MONGODB_ADMINPASSWORD: \${MONGO_INITDB_ROOT_PASSWORD:-password}
      ME_CONFIG_MONGODB_URL: mongodb://\${MONGO_INITDB_ROOT_USERNAME:-admin}:\${MONGO_INITDB_ROOT_PASSWORD:-password}@mongodb:27017/
      ME_CONFIG_BASICAUTH: false
    depends_on:
      - mongodb
    networks:
      - <%= projectName %>-network

<% if (isMinIO) { -%>
  minio:
    image: minio/minio
    container_name: <%= projectName %>-minio
    restart: unless-stopped
    ports:
      - '9000:9000'
      - '9001:9001'
    environment:
      MINIO_ROOT_USER: \${MINIO_ACCESS_KEY:-minioadmin}
      MINIO_ROOT_PASSWORD: \${MINIO_SECRET_KEY:-minioadmin}
    command: server /data --console-address ":9001"
    volumes:
      - minio_data:/data
    networks:
      - <%= projectName %>-network

<% } -%>
<% if (hasRedis) { -%>
  redis:
    image: redis:7-alpine
    container_name: <%= projectName %>-redis
    restart: unless-stopped
    ports:
      - '6379:6379'
    volumes:
      - redis_data:/data
    networks:
      - <%= projectName %>-network

<% } -%>
volumes:
  mongodb_data:
<% if (isMinIO) { -%>
  minio_data:
<% } -%>
<% if (hasRedis) { -%>
  redis_data:
<% } -%>

networks:
  <%= projectName %>-network:
    driver: bridge
