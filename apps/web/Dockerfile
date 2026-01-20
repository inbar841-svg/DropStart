FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root workspace config
COPY package.json pnpm-workspace.yaml ./

# Copy packages
COPY apps/web ./apps/web
# COPY packages ./packages

# Install dependencies
RUN pnpm install

WORKDIR /app/apps/web

CMD ["pnpm", "dev"]
