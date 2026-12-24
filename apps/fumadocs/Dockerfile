# Build from the repository root:
#   docker build -f apps/fumadocs/Dockerfile -t oneport-gtm/fumadocs .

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
RUN pnpm --filter fumadocs build

FROM nginxinc/nginx-unprivileged:1.29-alpine AS runtime

COPY apps/fumadocs/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /workspace/apps/fumadocs/.output/public /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD ["CMD-SHELL", "wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1"]

STOPSIGNAL SIGQUIT

CMD ["nginx", "-g", "daemon off;"]
