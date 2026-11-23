FROM node:24.22.3-alpine AS workspace

ENV PNPM_HOME=/pnpm \
    PATH=/pnpm:$PATH \
    HUSKY=0 \
    NX_DAEMON=false \
    NX_NO_CLOUD=true \
    STORYBOOK_DISABLE_TELEMETRY=1

RUN npm install --global pnpm@12.21.0

WORKDIR /workspace

COPY pnpm-lock.yaml pnpm-workspace.yaml ./
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store pnpm fetch

COPY . .
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store pnpm install --offline --frozen-lockfile

FROM workspace AS build
RUN pnpm nx run @eis/storybook:build-composed --output-style=static

FROM nginx:1.31.9-alpine AS runtime
COPY --from=build /workspace/apps/storybook/dist /usr/share/nginx/html
EXPOSE 80
