# Build stage: install dependencies and produce the self-contained bundle with `kovex build`.
FROM node:22.18-alpine AS build
WORKDIR /app
ARG PNPM_VERSION=10.34.6
RUN npm install -g pnpm@${PNPM_VERSION}
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm exec kovex build src/app.ts --out dist

# Runtime stage: only the build output, no dependencies, no source.
FROM node:22.18-alpine
WORKDIR /app
COPY --from=build /app/dist ./dist
ENV HOST=0.0.0.0 NODE_ENV=production
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD ["node", "-e", "fetch(`http://127.0.0.1:${process.env.PORT ?? 3000}/health`).then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "dist/server.mjs"]
