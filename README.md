# EIS Platform

A unified, modular, headless web platform for Enterprise Estonia (EIS): a Directus CMS, a Next.js
frontend and the DDS 2.0 design system, in one Nx monorepo.

## Run it

Requirements: Docker with Docker Compose v2.

```bash
git clone <repository-url> eis
cd eis
docker compose up
```

The first start builds the images, which takes a few minutes. No `.env` file, SQL import, migration
command or manual Directus setup is needed: the database is created and migrated on start.

| Service                | URL                   |
| ---------------------- | --------------------- |
| Website (Next.js)      | http://localhost:3000 |
| Directus admin panel   | http://localhost:8055 |
| Storybook (all in one) | http://localhost:6006 |

Directus admin: `admin@example.com` / `admin`.

Defaults live in `compose.yaml`; to override them, copy `.env.example` to `.env` and edit it.

Stop with `docker compose down`; add `-v` to also delete the database and uploads.

## Repository

| Path                 | What it is                                                                   |
| -------------------- | ---------------------------------------------------------------------------- |
| `apps/web`           | Next.js 16 site (App Router, SSR), reads content from Directus               |
| `apps/cms`           | Directus 12 image: extensions and the schema snapshot applied on start       |
| `apps/storybook`     | Storybook host that composes the Storybooks below into one                   |
| `packages/dds-core`  | DDS 2.0 design system on Panda CSS: tokens, semantic tokens, themes, recipes |
| `packages/dds-ui`    | React components on React Aria, styled with the `dds-core` recipes           |
| `packages/dds-icons` | Icon components (to be filled)                                               |

Stack: Nx 24, pnpm 12, TypeScript 6, React 19, Next.js 16, Panda CSS 2, React Aria Components,
Storybook 10, Directus 12, PostgreSQL 18.

## Develop locally

Requirements: Node.js 24 and pnpm 12 (`npm install --global pnpm@12`).

```bash
pnpm install
```

```bash
docker compose up database cms
```

```bash
pnpm nx dev @eis/web
```

| Command                            | What it does                                                    |
| ---------------------------------- | --------------------------------------------------------------- |
| `pnpm storybook`                   | All Storybooks: host on 6006, dds-ui 6007, icons 6008, web 6009 |
| `pnpm storybook:build`             | Static composed Storybook in `apps/storybook/dist`              |
| `pnpm nx run @eis/dds-core:studio` | Panda Studio for the design system                              |
| `pnpm lint`                        | ESLint in every project                                         |
| `pnpm typecheck`                   | TypeScript in every project                                     |
| `pnpm format`                      | Prettier over the repository                                    |

## Code style

Formatting and naming are enforced by tools, not by review. Git hooks ([Husky](https://typicode.github.io/husky/)
in `.husky/`) are installed by `pnpm install`, and any ESLint error or warning stops the commit or
the push:

| Hook         | What runs                                                                                                |
| ------------ | -------------------------------------------------------------------------------------------------------- |
| `pre-commit` | [lint-staged](lint-staged.config.ts) on staged files: `prettier --write`, then `eslint --max-warnings=0` |
| `pre-push`   | `pnpm format:check` and `pnpm lint` (ESLint with `--max-warnings=0` in every project)                    |

`pre-push` checks the working copy, so uncommitted files can fail it too. Docker builds skip the
hooks (`HUSKY=0`).

**Formatting.** One Prettier config for the whole repository, [`prettier.config.ts`](prettier.config.ts):
double quotes, semicolons, trailing commas, 120-character lines, 2-space indentation. Tool configs
are written in TypeScript (`*.config.ts`) wherever the tool supports it.

**File and folder names** are kebab-case: `button.tsx`, `button.stories.tsx`,
`panda.lib.config.ts`, `font-sizes.ts`, `dds-core/`. Only the part before the first dot is checked,
so suffixes such as `.stories` or `.config` are fine. Next.js App Router folders also allow route
syntax: `[serviceSlug]`, `(marketing)`, `@modal`, `_private`. Conventional names stay as they are
(`README.md`, `Dockerfile`, `.storybook/`).

**Names in code:**

| What                             | Case                        | Example                      |
| -------------------------------- | --------------------------- | ---------------------------- |
| Variables, functions, parameters | camelCase                   | `fontSizes`, `isUp`          |
| React components                 | PascalCase                  | `Button`, `RootLayout`       |
| Types, interfaces, enums         | PascalCase                  | `ButtonProps`                |
| Object keys                      | any (tokens, CSS selectors) | `"2xl"`, `"&[data-hovered]"` |

**React components** are arrow functions assigned to a `const`, never `function` declarations:

```tsx
const HomePage = () => <main />;

export default HomePage;
```

The ESLint rules behind this, in [`eslint.config.ts`](eslint.config.ts):
`check-file/filename-naming-convention` and `check-file/folder-naming-convention`
([eslint-plugin-check-file](https://github.com/dukeluo/eslint-plugin-check-file)),
`@typescript-eslint/naming-convention` and `react/function-component-definition`.
