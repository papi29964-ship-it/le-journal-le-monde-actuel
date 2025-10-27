# Backend Dockerfile for Le Monde Actuel
# Builds the server with pnpm and runs the bundled dist/index.js
FROM node:20-slim AS builder
WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy package files and install deps
COPY package.json pnpm-lock.yaml ./
COPY server/package.json server/
COPY client/package.json client/

# Install dependencies (production + dev for build)
RUN pnpm install --frozen-lockfile

# Copy the whole repo and build
COPY . .
RUN pnpm build

# Production image
FROM node:20-slim AS runner
WORKDIR /app

# Install only production dependencies
RUN corepack enable && corepack prepare pnpm@latest --activate
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile

# Copy built files
COPY --from=builder /app/dist ./dist

EXPOSE 3000
ENV NODE_ENV=production

CMD ["node", "dist/index.js"]
