# Stage 1: Build
FROM node:22-slim AS builder

# Install build tools for native modules (e.g. bcrypt, sharp, etc.)
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    build-essential \
    python3 \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Create app directory
WORKDIR /app

# Copy dependency definitions
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy full repo
COPY . .

# Build the target app (Nx specific)
RUN npx nx build api --development

# Stage 2: Production container
FROM node:22-slim

# Create non-root user (recommended for security)
RUN apt-get update && apt-get install -y curl

RUN useradd --user-group --create-home --shell /bin/false appuser

WORKDIR /app

# Copy only built app + runtime dependencies
COPY --from=builder /app/dist/apps/api ./dist
COPY --from=builder /app/dist/apps/api/package*.json ./

# Install only production deps
RUN npm install --omit=dev && npm cache clean --force

USER appuser

EXPOSE 3333

CMD ["node", "dist/main.js"]
