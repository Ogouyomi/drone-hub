# Web (Next.js) Dockerfile
FROM node:20-alpine AS base
WORKDIR /app

# Enable corepack (yarn) and pin Yarn to match package.json packageManager
RUN corepack enable && corepack prepare yarn@3.2.3 --activate

# Copy all files
COPY . .

# Install deps with Yarn Berry (allow lockfile updates)
RUN yarn install

# Provide env required by Next.js
ARG NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY
ARG MEDUSA_BACKEND_URL
ENV NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=${NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY}
ENV MEDUSA_BACKEND_URL=${MEDUSA_BACKEND_URL}

EXPOSE 3000

# Run in dev mode to avoid build-time data fetching issues
CMD ["yarn", "dev"]
