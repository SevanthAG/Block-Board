# BlockBoard

BlockBoard is a real-time Kanban and project management application. Teams can organize work into organizations, boards, sections, and issues, with changes synchronized to connected board members.

## Features

- User registration and cookie-based sign-in
- Organization workspaces with admin and member roles
- Boards and sections for organizing work
- Issues with titles and descriptions
- Live issue creation, editing, deletion, and movement across sections
- Live section creation, editing, and deletion

## Tech stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Backend:** Bun, Express, WebSocket (`ws`)
- **Database:** PostgreSQL with Prisma ORM
- **Monorepo:** Bun workspaces and Turborepo

## Repository structure

```text
apps/
  Backend/       HTTP API and WebSocket server
  Frontend/      React single-page application
packages/
  db/            Prisma schema, migrations, and database client
  types/         Shared TypeScript event types
  ui/            Shared UI components
  eslint-config/ Shared lint configuration
  typescript-config/ Shared TypeScript configurations
Docs/
  PROJECT_DOCUMENTATION.md  Detailed architecture and API guide
```

## Requirements

- Bun `1.4.2`
- Node.js `24` or newer
- PostgreSQL

## Local development

### 1. Install dependencies

Run from the repository root:

```bash
bun install
```

### 2. Configure environment variables

Create `packages/db/.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME?schema=public"
```

Create `apps/Backend/.env`:

```env
JWT_SECRET="replace-with-a-long-random-secret"
```

The root [`.env.example`](.env.example) lists both required variables and where each value belongs. Keep real values private. Local `.env` files are ignored by Git. The database package loads `packages/db/.env` directly.

### 3. Apply migrations and generate Prisma Client

From `packages/db`, run:

```bash
bunx prisma migrate dev --config prisma7.config.ts
bunx prisma generate --config prisma7.config.ts
```

### 4. Start the backend and frontend

Open two terminals from the repository root.

Backend:

```bash
cd apps/Backend
bun run dev
```

Frontend:

```bash
cd apps/Frontend
bun run dev
```

The backend serves HTTP and WebSocket traffic on `http://localhost:3000`. The Vite development server is available at `http://localhost:5173` by default. The frontend API URL and backend CORS allowlist currently target local development.

## Workspace scripts

From the repository root:

| Command               | Description                                                  |
| --------------------- | ------------------------------------------------------------ |
| `bun run dev`         | Start workspace development tasks through Turborepo          |
| `bun run build`       | Build workspace packages that define a build task            |
| `bun run lint`        | Lint workspace packages that define a lint task              |
| `bun run check-types` | Type-check workspace packages that define a check-types task |
| `bun run format`      | Format TypeScript and Markdown files with Prettier           |

The frontend also provides `bun run build`, `bun run lint`, and `bun run preview` from `apps/Frontend`.

## Application routes

| Route                                 | Description                       |
| ------------------------------------- | --------------------------------- |
| `/`                                   | Landing page                      |
| `/signin`                             | Sign in                           |
| `/signup`                             | Create an account                 |
| `/dashboard`                          | User dashboard                    |
| `/organization/:orgId/dashboard`      | Organization dashboard            |
| `/organization/:orgId/settings`       | Organization settings and members |
| `/organization/:orgId/board/:boardId` | Kanban board                      |

Dashboard, organization, and board routes require authentication.

## Current scope

Issues currently contain a title and description. Assignees, due dates, labels, priorities, and comments are not part of the current data model. See [the detailed project documentation](Docs/PROJECT_DOCUMENTATION.md) for the architecture, API routes, WebSocket event shapes, data model, and known gaps.

## Security and deployment configuration

The current configuration is intended for local development. Before deployment, configure the frontend API endpoint and backend CORS origins for the deployed domains, and use secure cookie settings over HTTPS. Do not commit secrets or local environment files.
