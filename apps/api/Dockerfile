FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root workspace config
COPY package.json pnpm-workspace.yaml ./

# Copy packages
COPY apps/api ./apps/api
# COPY packages ./packages

# Install dependencies
RUN pnpm install

WORKDIR /app/apps/api

# Generate Prisma Client
RUN npx prisma generate

# Run migrations (will be applied when container starts)
# RUN npx prisma migrate deploy

CMD ["sh", "-c", "npx prisma migrate deploy && pnpm start:dev"]
