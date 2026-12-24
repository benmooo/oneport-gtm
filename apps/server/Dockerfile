# Build from the repository root:
#   docker build -f apps/server/Dockerfile -t oneport-gtm/server .

FROM node:24-bookworm-slim AS build

ENV CI=true \
    PNPM_HOME=/pnpm
ENV PATH="${PNPM_HOME}:${PATH}"

RUN npm install --global pnpm@12.30.1

WORKDIR /workspace

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY apps/server/package.json apps/server/package.json
COPY apps/web/package.json apps/web/package.json
COPY apps/fumadocs/package.json apps/fumadocs/package.json
COPY packages/api/package.json packages/api/package.json
COPY packages/db/package.json packages/db/package.json
COPY packages/ui/package.json packages/ui/package.json
COPY packages/config/package.json packages/config/package.json
COPY apps/web/.env.schema apps/web/.env.schema
COPY apps/server/.env.schema apps/server/.env.schema
COPY packages/db/.env.schema packages/db/.env.schema

RUN mkdir -p apps/web/src apps/server/src packages/db/src \
 && pnpm install --frozen-lockfile

COPY . .
RUN pnpm --filter server build \
 && pnpm --filter server --prod deploy /prod/server

FROM oven/bun:1.5.0-slim AS runtime

ENV NODE_ENV=production \
    PORT=3000 \
    BUN_RUNTIME_TRANSPILER_CACHE_PATH=0

WORKDIR /home/bun/app

COPY --from=build --chown=bun:bun /prod/server/node_modules ./node_modules
COPY --from=build --chown=bun:bun /prod/server/package.json ./package.json
COPY --from=build --chown=bun:bun /prod/server/.env.schema ./.env.schema
COPY --from=build --chown=bun:bun /prod/server/bunfig.toml ./bunfig.toml
COPY --from=build --chown=bun:bun /workspace/apps/server/dist ./dist

USER bun

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD ["bun", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/healthz').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]

CMD ["bun", "dist/index.mjs"]
