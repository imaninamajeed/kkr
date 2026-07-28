# Build context is the repository root (see docker/docker-compose.yml),
# so all COPY paths below are relative to the repo root, not this file.
FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ENV HOST=0.0.0.0
ENV PORT=26061

EXPOSE 26061

CMD ["sh", "-c", "npm run dev -- --host \"$HOST\" --port \"$PORT\""]
