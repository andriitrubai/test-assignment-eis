FROM node:24.22.3-alpine AS workspace

ENV PNPM_HOME=/pnpm \
    PATH=/pnpm:$PATH \
    HUSKY=0 \
    NX_DAEMON=false \
    NX_NO_CLOUD=true \
    NEXT_TELEMETRY_DISABLED=1

RUN npm install --global pnpm@12.21.0

WORKDIR /workspace

COPY pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store pnpm fetch

COPY . .
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store pnpm install --offline --frozen-lockfile

FROM workspace AS build
ARG WEB_PUBLIC_URL=http://localhost:3000
ENV WEB_PUBLIC_URL=$WEB_PUBLIC_URL
RUN pnpm nx run @eis/web:build --output-style=static

FROM node:24.22.3-alpine AS runtime

ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    NEXT_TELEMETRY_DISABLED=1

WORKDIR /app

COPY --from=build --chown=node:node /workspace/apps/web/.next/standalone ./
COPY --from=build --chown=node:node /workspace/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=node:node /workspace/apps/web/public ./apps/web/public
COPY --from=build --chown=node:node /workspace/apps/web/scripts/warmup.mjs ./apps/web/scripts/warmup.mjs

USER node
EXPOSE 3000

CMD ["node", "apps/web/server.js"]
