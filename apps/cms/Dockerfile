FROM node:24.22.3-alpine AS workspace

ENV PNPM_HOME=/pnpm \
    PATH=/pnpm:$PATH \
    HUSKY=0 \
    NX_DAEMON=false \
    NX_NO_CLOUD=true

RUN npm install --global pnpm@12.21.0

WORKDIR /workspace

COPY pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store pnpm fetch

COPY . .
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store pnpm install --offline --frozen-lockfile

FROM workspace AS build
RUN pnpm --filter @eis/bundle-migrator --filter @eis/bundle-dds-icons --filter @eis/hook-constraints --filter @eis/hook-revalidate --filter @eis/bundle-contact --filter @eis/bundle-preview --filter @eis/bundle-search --filter @eis/inline-form-interface build

FROM directus/directus:11.13.0

COPY --from=build --chown=node:node /workspace/apps/cms/extensions/ /directus/extensions/
COPY --chown=node:node apps/cms/snapshot/ /directus/snapshot/
COPY --chown=node:node apps/cms/snapshot.config.json /directus/snapshot.config.json

USER node
RUN mkdir -p /directus/generated
