FROM directus/directus:12.7.0

COPY --chown=node:node extensions/ /directus/extensions/
COPY --chown=node:node schema/ /directus/eis/schema/
COPY --chown=node:node docker/start.ts /directus/eis/start.ts

CMD ["node", "/directus/eis/start.ts"]
