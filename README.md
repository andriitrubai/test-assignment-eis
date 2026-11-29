# EIS Platform

> [!WARNING]
> Read [DDS troubleshooting](DDS-TROUBLESHOOTING.md) before you work with the design system. The
> Figma tokens were renamed when they were ported to Panda CSS. The file maps every Figma
> variable to its token in code and lists the known issues in the Figma export.

Work in progress.

## Tech stack

The list covers the main technologies and tools only. The full dependency list is in the
`package.json` files and `pnpm-workspace.yaml`.

### Environment

- Node.js 24
- pnpm 12.21.0
- Nx 24.0.6
- Docker
- TypeScript 6.0.3

### Frontend

- Next.js 16.4.6 (App Router)
- React 19.3.0
- React Aria Components 1.22.1
- GraphQL 17.1.0
- Apollo Client 4.3.8
- Apollo Client integration for Next.js 0.14.5
- Panda CSS 2.6.0
- Storybook 10.6.8

### Backend

- Directus 11.13.0

### Database

- PostgreSQL 18.7

### Tooling

- ESLint 10.15.0
- Prettier 3.10.1
- Husky 9.1.7
- lint-staged 17.6.2

### Testing

- Vitest 5.1.1
- Storybook Vitest addon 10.6.8 (browser mode, Chromium)
- Playwright 1.65.1
- axe-core 4.14 (`@storybook/addon-a11y`, `@axe-core/playwright`)

## Run it

1. Clone the repository over HTTPS or SSH and go into it:

   ```bash
   git clone https://github.com/andriitrubai/test-assignment-eis.git eis
   ```

   ```bash
   git clone git@github.com:andriitrubai/test-assignment-eis.git eis
   ```

   ```bash
   cd eis
   ```

2. Start the services (requires Docker with Docker Compose v2):

   ```bash
   docker compose up
   ```

   > The first start builds the images and takes a few minutes.

Defaults live in `compose.yaml`. To override them, copy `.env.example` to `.env` and edit it.

## Services

| Service              | URL                   |
| -------------------- | --------------------- |
| Web App (Next.js 16) | http://localhost:3000 |
| Directus CMS         | http://localhost:8055 |
| Storybook Host       | http://localhost:6006 |

### Directus CMS credentials

```
login: admin@example.com
pass: admin
```

`DIRECTUS_ADMIN_EMAIL` and `DIRECTUS_ADMIN_PASSWORD` in `.env` are applied on every CMS start. The demo administrator does not use two-factor authentication.

The MCP token that used to be published in this README and in the CMS snapshot has been retired. It is no longer applied to a new database.

### Directus MCP

The seeded MCP user has no token in the snapshot. Set `MCP_TOKEN` in `.env` to choose one. When `MCP_TOKEN` is empty, the CMS generates a token the first time that user has none and prints it once in the CMS log. A later change of `MCP_TOKEN` replaces the stored token on the next CMS start.

Send the token as a header:

```
Authorization: Bearer <MCP_TOKEN>
```

The endpoint is `${DIRECTUS_PUBLIC_URL}/mcp`. Directus also accepts the token as the `access_token` query parameter, for example `${DIRECTUS_PUBLIC_URL}/mcp?access_token=<MCP_TOKEN>`. That puts the token in URLs, logs and browser history, so it is not a secure way to pass it.

## What to look at

Follow this order. It is the path from the presentation.

1. Start the stack with `docker compose up`. The first run builds the images. In the console the database becomes healthy, then the CMS, then the website. Storybook starts beside them. When the website is healthy, `web-warmup` runs once: it reads `/sitemap.xml` and requests every published page, so the frontend generates those pages.

2. Open http://localhost:8055 and sign in with the admin email and password above.

3. Open **Settings**. This one item is the shared content of the site: the header logo, the footer logo, the favicon, the header with its navigation, the footer, the social links, `robots.txt`, `llms.txt`, and SEO fields for each language. The website serves `/robots.txt` and `/llms.txt` from this item.

4. Open **Pages** and open one page. Each language has its own translation. The translation is built from blocks in the block builder, and their order is the order on the page. The SEO fields for that translation are below the blocks.

5. Open **Contact Requests**. Each row is a message sent from the contact form.

6. Open **Revalidation Log**. Each row is one call from the CMS to the website cache.

7. Open **AI Prompts**. Each row is a sample prompt template an MCP client can load by name. The client can also send prompts of its own.

8. Open **Settings → AI → Model Context Protocol**. This is the MCP server, at http://localhost:8055/mcp.

9. Go back to a page and open its preview. The address is `http://localhost:3000/api/preview/pages/<id>`. It renders that page, including blocks that are not published. The response status is 404. That is expected: the body is the page. Save a change and reload the preview to see it. **Open page** sends a published page to its public address. From there, move through the site.

10. Open http://localhost:6006. Storybook shows the components of the design system and the website.

## Repository structure

The tree shows the key parts of the system only.

```
.
├── apps/
│   ├── web/                 Next.js app
│   ├── web-e2e/             Playwright E2E tests against the Docker stack
│   ├── cms/                 Directus image, bundle-migrator and snapshot
│   └── storybook/           Storybook host that composes the other Storybooks
└── packages/
    ├── dds-core/            DDS 2.0 design system on Panda CSS
    ├── dds-ui/              React components on React Aria, styled with dds-core recipes
    ├── dds-assets/          SVG asset components: icons, pictograms, flags
    ├── dds-branding/        Brand assets
    ├── dds-fonts/           Aino and Inter font files, loaded via next/font or plain @font-face
    ├── dds-utils/           Shared design system utilities
    └── storybook-utils/     Storybook docs blocks, token reader and theme toolbar
```

## Developing

Requirements: Node.js 24, pnpm 12 (`npm install --global pnpm@12`), Docker with Docker Compose v2.

Install the dependencies. The command also installs the git hooks.

```bash
pnpm install
```

Create the environment file:

```bash
cp .env.example .env
```

The web app requires `WEB_PUBLIC_URL`, `DIRECTUS_URL` and `REVALIDATE_SECRET` and has no defaults
for them. Nx loads `.env` from the repository root for `pnpm nx dev @eis/web` and
`pnpm nx build @eis/web`. Without the file both commands fail with the name of the missing
variable. `docker compose up` does not need the file: `compose.yaml` holds the defaults.

The dev servers use the same ports as the Docker stack. Stop the matching containers first, for
example `docker compose stop web storybook`.

### Frontend

#### Web app with the design system

Starts Next.js on http://localhost:3000 and rebuilds `dds-core` and `dds-ui` on every change:

```bash
pnpm nx run-many -t dev lib:watch -p @eis/web @eis/dds-core @eis/dds-ui
```

Web app only, with the libraries built once:

```bash
pnpm nx dev @eis/web
```

#### Storybook

All Storybooks composed in the host on http://localhost:6006:

```bash
pnpm storybook
```

| Project             | Command                               | URL                   |
| ------------------- | ------------------------------------- | --------------------- |
| `@eis/dds-ui`       | `pnpm nx storybook @eis/dds-ui`       | http://localhost:6007 |
| `@eis/dds-assets`   | `pnpm nx storybook @eis/dds-assets`   | http://localhost:6008 |
| `@eis/web`          | `pnpm nx storybook @eis/web`          | http://localhost:6009 |
| `@eis/dds-core`     | `pnpm nx storybook @eis/dds-core`     | http://localhost:6010 |
| `@eis/dds-branding` | `pnpm nx storybook @eis/dds-branding` | http://localhost:6011 |

Static build of the composed Storybook into `apps/storybook/dist`:

```bash
pnpm storybook:build
```

#### SEO metadata

`generateMetadata` in `apps/web/src/app/[locale]/(public)/[[...slug]]/page.tsx` builds the page `<head>`
from the `seo` JSON of `pages_translations`. `settings_seo_translations.seo` supplies the site-wide
defaults.

| Directus field     | Rendered as                                            |
| ------------------ | ------------------------------------------------------ |
| `title`            | `<title>` (used as is), `og:title`, `twitter:title`    |
| `meta_description` | `description`, `og:description`, `twitter:description` |
| `og_image`         | `og:image` and `twitter:image` via `/api/assets/<id>`  |
| `no_index`         | `robots` `noindex`; `no_follow` gives `nofollow`       |

Without a page value the page falls back to the site value, then to the page title. A page without a
CMS title gets the title template `%s | EIS`. The default title of the root layout is the site SEO
title.

The canonical URL is not stored in the CMS. `getPageAlternates` computes it from the page path in the
current locale (`/` for the Estonian home page, `/en/...` for English pages). `metadataBase` is
`WEB_PUBLIC_URL`, so the rendered canonical, `og:url` and `og:image` are absolute. The `hreflang`
alternates come from the paths of all locales of the page.

#### Design system packages

| Command                               | Result                                              |
| ------------------------------------- | --------------------------------------------------- |
| `pnpm nx run @eis/dds-core:lib:watch` | Rebuilds tokens, recipes and themes on every change |
| `pnpm nx run @eis/dds-ui:lib:watch`   | Rebuilds the component styles on every change       |

#### Images

Images are Directus files served through the asset proxy `/api/assets/<id>`
(`apps/web/src/app/api/assets/[id]/route.ts`). Components render them with `next/image` and a
`sizes` value, so the default Next.js loader (`/_next/image`) resizes each image to the widths the
layout needs and converts it to WebP or AVIF. No custom loader and no Directus transform presets are
used.

Caching works through HTTP headers. Directus answers with `Cache-Control: public, max-age=2592000`
(`ASSETS_CACHE_TTL`, 30 days by default), and the proxy passes the header on. The browser caches the
original file, and `/_next/image` caches every resized variant for the same time. The proxy fetches
Directus with `cache: "no-store"`. That option turns off only the Next.js data cache for the binary
body, so Directus receives a request only on a cache miss.

A file replaced in Directus under the same id stays cached until the TTL expires. An uploaded new
file gets a new id and a new URL. To show replaced files sooner, lower `ASSETS_CACHE_TTL` in the CMS
environment.

UI icons and pictograms are React components from the DDS icon set (`@eis/dds-assets`). They follow
`currentColor` and the theme. Editors choose an icon by name in Directus, so content does not need
icon files.

### Backend

#### Directus

Starts PostgreSQL and Directus on http://localhost:8055 with [`compose.dev.yaml`](compose.dev.yaml)
on top of `compose.yaml`:

```bash
pnpm nx dev @eis/cms
```

The dev file mounts the built extensions in `apps/cms/extensions/`, plus `apps/cms/snapshot/`,
`apps/cms/snapshot.config.json` and `apps/cms/generated/`, and turns on `EXTENSIONS_AUTO_RELOAD`.
Both compose files bind-mount `apps/cms/uploads/` to `/directus/uploads`, so a clean checkout
already has the committed files in the container. The image build compiles the extensions and
copies `apps/cms/extensions/` into `/directus/extensions`.

#### Extensions

Extension sources live in `apps/cms/src`. `@eis/bundle-migrator` is `apps/cms/src/bundle-migrator`.
Shared helpers, including `itemsServiceFactory`, live in `@eis/cms-common` (`apps/cms/src/common`).
Its build writes `apps/cms/extensions/bundle-migrator`, which the dev stack mounts into Directus.
`pnpm nx dev @eis/cms` builds it before the containers start. Rebuild it on every change with:

```bash
pnpm nx dev @eis/bundle-migrator
```

Directus reloads the extension after every build without a restart. In development the admin UI
shows a toolbar with **Generate Snapshot**.

#### Data model

The data model lives in `apps/cms/snapshot/`, one folder of YAML files per collection, plus
`root.yml`. `apps/cms/snapshot.config.json` says which collection data to skip or apply for
`development` and `production` (`PHASE` in `.env`).

On every CMS start the migrator compares that snapshot with the database and applies the difference.
Schema changes always apply. In development, collection rows apply too. In production only the
collections listed for that phase apply, together with Directus roles, permissions, dashboards,
panels, flows and operations.

There is no snapshot until the first generate. The dev stack then writes one from the current
database (`pnpm nx dev @eis/cms`):

```bash
pnpm nx run @eis/cms:schema:snapshot
```

The same action is `GET /migrator-api/generate`. Review the YAML diff before you commit it: every
environment applies that snapshot on its next start. The generate also writes TypeScript types to
`apps/cms/generated/schema.ts` outside production.

`GET /migrator-api/diff` shows the pending diff. `GET /migrator-api/apply` applies the snapshot
again without a restart. Outside development those routes require an admin session.

#### Blocks

A page translation is an ordered list of blocks. A block reflects appearance: how a region looks and
which pieces an editor fills in. It is not bound to the content. The same block can hold different
subjects, and the same set of blocks can build any page. An editor chooses a block for the look the
page needs.

#### Search

`GET /search?lang=et&q=laen` searches the published pages of that site language. `lang` is `et` or `en`
(the Directus codes `et-EE` and `en-US` are accepted too). A query shorter than two characters returns
no pages. The response has `popular` (the suggested queries for that language) and `results`: page id,
title, short description, and page type.

The `page_search` collection holds one plain-text row per published page and language. Postgres keeps a
generated `search_vector` for that row, using the `english` or `estonian` text search configuration, and
ranks a title match above the description and the body. The search hook rebuilds a page when its content
changes, using the same affected-page lookup as revalidation, and rebuilds every published page when the
CMS starts. `page_search` is derived, so snapshot generation skips its rows. Suggested queries are the
`popular_searches` rows in the snapshot. Production applies that collection on start, so the migrator
inserts, updates, and deletes those rows to match the snapshot.

Later, if the same queries are repeated often or the index outgrows Postgres, cache repeated queries for
a short time or move the index to an external search engine.

#### Revalidation

When page content or the site settings change, the CMS posts to `${WEB_PUBLIC_URL}/api/revalidate`.
The website then calls `revalidatePath` for the affected routes. Public pages also set
`revalidate = 60`, so a page refreshes on its own within a minute.

`revalidatePath` clears the cache of the Next.js process that handled the request. The CMS calls one
site URL. With more than one web replica, only the replica that received the call drops its cache.
The others keep the previous page until their own 60-second revalidation runs. This stack runs a
single web instance, so that is enough here.

##### Solution for more than one web replica

Store the page cache in Redis through Next.js `cacheHandler`, and set `cacheMaxMemorySize` to `0` so
a replica does not keep a private copy. `revalidatePath` then records the invalidation in Redis.
Every replica reads that store on the next request and rebuilds the page. The CMS keeps posting once
to `WEB_PUBLIC_URL`. The 60-second `revalidate` remains the fallback when Redis cannot be reached.

#### Public access and preview

The public policy can read the website content collections. Those
permissions have no filter, so unpublished rows are readable without a token. `contact_requests`,
`page_search` and `popular_searches` are not on that policy.

The Directus preview URL for a page is `{{env_web_url}}/api/preview/pages/{{id}}`. It carries no
token. The website renders that page, including unpublished blocks, for anyone who knows the id.
The response status is 404. The body is still the rendered page. The status marks the address as
not a public page. `?redirect=1` sends a published page to its public path.

The pages collection is not expected to hold secret information. On the website, a page whose status
is not `published` is left out of the sitemap and has no public route, so it is not available for
indexing. Preview URLs are not in the sitemap either. Their response sets `X-Robots-Tag: noindex, nofollow` and the page metadata sets `robots` to `noindex, nofollow`.

##### Proposed solution for production

Limit the public policy to published rows. Unpublished preview uses one dynamic token. The website
creates it when an editor opens preview, for one page, with a short lifetime, and discards it after
use or expiry. It is bound to the request that created it: the client IP, the browser User-Agent, and
the Directus session. The preview request has to match. A link opened from another machine, another
browser, or after logout fails.

The token is sent in a POST body, not in the query string. Access logs, proxy logs, browser history
and the Referer header store the request URL, so a token that stays out of that URL is not written
there.

### Testing

#### Setup

Install the browser for the Storybook and E2E tests once:

```bash
pnpm --filter @eis/web-e2e exec playwright install chromium
```

#### Unit and Storybook tests

Unit tests are `*.test.ts` and `*.test.tsx` files next to the code they cover. Every story is a
test too: Vitest renders it in Chromium and runs axe on it. An accessibility violation fails the
test.

| Command                                           | Runs                                      |
| ------------------------------------------------- | ----------------------------------------- |
| `pnpm test`                                       | Unit and Storybook tests in every project |
| `pnpm nx test @eis/dds-ui`                        | Tests of one project                      |
| `pnpm nx test @eis/dds-ui -- --project storybook` | Storybook tests of one project only       |

#### Figma comparison

```bash
pnpm nx run @eis/dds-ui:test:figma
```

Compares each design-system component with its Figma references, variant by variant. `pnpm test`
does not run it. The report lands in `packages/dds-ui/test-output/figma/index.html` and in the
"Diff" tab of the Storybook "Design" panel.

#### E2E tests

```bash
pnpm e2e
```

Playwright runs `apps/web-e2e` in Chromium against the Docker stack. If the stack is not running,
Playwright builds and starts it with `docker compose up --build` and stops it after the run. A
running stack is reused. Ports 3000, 8055 and 6006 must be free or taken by this stack.

The E2E tests scan pages with axe against WCAG 2.2 AA. Set `BASE_URL` to test another address,
for example `BASE_URL=https://staging.example.com pnpm e2e`.

### Checks

| Command             | Result                         |
| ------------------- | ------------------------------ |
| `pnpm lint`         | ESLint in every project        |
| `pnpm typecheck`    | TypeScript in every project    |
| `pnpm format`       | Prettier over the repository   |
| `pnpm format:check` | Prettier check without writing |

The git hooks run these checks on commit and push, see [Git hooks](#git-hooks). They do not run
the tests, see [Testing](#testing-1).

## Code style

Prettier and ESLint enforce the rules below. The git hooks run both before every commit and push.

### Formatting

One Prettier config for the whole repository, [`prettier.config.ts`](prettier.config.ts):

- double quotes
- semicolons
- trailing commas
- 120-character lines
- 2-space indentation

Tool configs are written in TypeScript (`*.config.ts`) wherever the tool supports it.

### File and folder names

File and folder names are kebab-case: `button.tsx`, `button.stories.tsx`, `panda.lib.config.ts`,
`font-sizes.ts`, `dds-core/`.

- ESLint checks only the part before the first dot, so suffixes such as `.stories` or `.config`
  pass.
- Next.js App Router folders also allow route syntax: `[serviceSlug]`, `(marketing)`, `@modal`,
  `_private`.
- Conventional names keep their form: `README.md`, `Dockerfile`, `.storybook/`.

### Names in code

| What                             | Case                        | Example                      |
| -------------------------------- | --------------------------- | ---------------------------- |
| Variables, functions, parameters | camelCase                   | `fontSizes`, `isUp`          |
| React components                 | PascalCase                  | `Button`, `RootLayout`       |
| Types, interfaces, enums         | PascalCase                  | `ButtonProps`                |
| Enum members                     | PascalCase                  | `Primary`                    |
| Object keys                      | any (tokens, CSS selectors) | `"2xl"`, `"&[data-hovered]"` |

A leading underscore is allowed for unused parameters: `_event`.

### Functions

Functions are arrow functions assigned to a `const`, never `function` declarations. Callbacks are
arrow functions too.

```ts
const isUp = async (port: number): Promise<boolean> => {
  const response = await fetch(`http://localhost:${port}/index.json`);
  return response.ok;
};
```

### React components

React components follow the same rule:

```tsx
export const Button = () => {
  return <button type="button">Save</button>;
};
```

### ESLint rules

The config, [`eslint.config.ts`](eslint.config.ts), extends the Nx base, TypeScript, JavaScript and
React presets, `eslint-config-prettier` and the Storybook recommended rules. The project adds these
rules:

| Rule                                    | Enforces                                           |
| --------------------------------------- | -------------------------------------------------- |
| `check-file/filename-naming-convention` | kebab-case file names                              |
| `check-file/folder-naming-convention`   | kebab-case folders, App Router syntax in`app/`     |
| `@typescript-eslint/naming-convention`  | the case rules from[Names in code](#names-in-code) |
| `func-style` (`expression`)             | no`function` declarations                          |
| `prefer-arrow-callback`                 | arrow functions as callbacks                       |
| `react/function-component-definition`   | arrow-function components                          |
| `@nx/enforce-module-boundaries`         | allowed dependencies between projects by tag       |

`check-file` comes from [eslint-plugin-check-file](https://github.com/dukeluo/eslint-plugin-check-file).
ESLint runs with `--max-warnings=0`: a warning fails the run like an error.

### Git hooks

`pnpm install` installs the [Husky](https://typicode.github.io/husky/) hooks from `.husky/`. Any
ESLint error or warning stops the commit or the push.

| Hook         | Runs                                                                                                     |
| ------------ | -------------------------------------------------------------------------------------------------------- |
| `pre-commit` | [lint-staged](lint-staged.config.ts) on staged files: `prettier --write`, then `eslint --max-warnings=0` |
| `pre-push`   | `pnpm format:check` and `pnpm lint`                                                                      |

`pre-push` checks the working copy, so uncommitted files can fail it too. Docker builds skip the
hooks (`HUSKY=0`).

## Git flow

### Branches

- `main` is the base branch. Nobody commits to it directly.
- Every task gets its own branch from an up-to-date `main`, named `<type>/<slug>`:
  `build/setup-nx-monorepo`, `feat/service-page`, `fix/header-focus`.
- `<type>` is one of the commit types below and matches the main effect of the task. `<slug>` is a
  short kebab-case name of the task.
- All work on the task, code and docs, goes to its branch.

### Commits

Commit messages follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/):

```
<type>(<scope>)!: <description>
```

| Type       | Use for                                      |
| ---------- | -------------------------------------------- |
| `feat`     | A new feature                                |
| `fix`      | A bug fix                                    |
| `refactor` | Restructuring code without changing behavior |
| `perf`     | A performance improvement                    |
| `docs`     | Documentation only                           |
| `style`    | Formatting, no change in behavior            |
| `test`     | Adding or correcting tests                   |
| `build`    | Build system, Docker, external dependencies  |
| `ci`       | CI configuration and scripts                 |
| `chore`    | Maintenance that fits no other type          |

- `<scope>` is optional: the project or area affected, for example `web`, `cms`, `dds-ui`, `docker`.
  Leave it out for repository-wide changes.
- `!` before the colon marks a breaking change.
- `<description>` uses the imperative mood, starts with a lowercase letter and has no trailing
  period.
- One logical change per commit. Split a change that does not fit in one line.

Examples from the history:

```
build: set up nx workspace with pnpm and typescript
feat(dds-ui): add react aria component library with storybook
feat(cms): add directus image with schema bootstrap
build(docker): add compose stack for database, cms, web and storybook
```

The [git hooks](#git-hooks) run Prettier and ESLint before every commit and push. They do not
check the commit message.
