# BlockBoard Project Documentation

## 1. Overview

BlockBoard is a web-based Kanban and project collaboration application. Users can create an account, organize work into organizations, create boards and sections, and manage issues on those boards. Board updates are shared with connected users in real time over WebSockets.

The repository is a Bun workspaces monorepo managed with Turborepo. It contains a React/Vite frontend, a Bun/Express backend, shared TypeScript types, and a Prisma/PostgreSQL database package.

## 2. Main capabilities

- Sign up, sign in, sign out, and retrieve the current user.
- Create and update organizations.
- Add organization members and assign `ADMIN` or `MEMBER` roles.
- Create and rename boards.
- Create, rename, and delete board sections.
- Create, update, delete, and move issues between sections.
- Receive section and issue changes through a live board connection.
- Protect application pages and API routes using a signed authentication cookie.

The issue model currently stores a title and description. Features such as assignees, due dates, labels, priorities, and comments are not represented in the current schema.

## 3. Repository layout

```text
apps/
  Backend/       Bun + Express API and WebSocket server
  Frontend/      React + Vite single-page application
packages/
  db/            Prisma schema, migrations, generated client, DB connection
  types/         Shared client/server WebSocket event types
  ui/            Shared UI component package
  eslint-config/ Shared lint configuration
  typescript-config/ Shared TypeScript configurations
Docs/            Project notes and documentation
```

### Frontend pages

Routes are defined in `apps/Frontend/src/App.tsx`:

| Route                                 | Purpose                           |
| ------------------------------------- | --------------------------------- |
| `/` and `/landing`                    | Public landing page               |
| `/signin`                             | Sign-in page                      |
| `/signup`                             | Registration page                 |
| `/dashboard`                          | User dashboard                    |
| `/organization/:orgId/dashboard`      | Organization dashboard            |
| `/organization/:orgId/settings`       | Organization settings and members |
| `/organization/:orgId/board/:boardId` | Kanban board                      |

Routes beneath `ProtectedRoutes` require an authenticated user.

## 4. Architecture and data flow

1. The frontend sends HTTP requests to the backend API and includes cookies using Axios `withCredentials`.
2. The backend verifies the JWT stored in the `token` cookie for protected API routes.
3. The backend reads and writes PostgreSQL through Prisma and the PostgreSQL driver adapter.
4. For live board changes, the frontend opens a WebSocket connection. The backend authenticates the connection from the same cookie.
5. The client joins a board room. Board listeners check organization membership before applying changes and broadcast resulting events to connected sockets in that room.

The backend listens on port `3000`; the Vite development server uses its default port `5173`.

## 5. Data model

The Prisma schema defines these entities:

| Model          | Purpose                    | Important relationships/fields                 |
| -------------- | -------------------------- | ---------------------------------------------- |
| `User`         | Application account        | Unique email, hashed password, memberships     |
| `Organization` | Workspace/team             | Name, description, memberships, boards         |
| `Membership`   | User's organization access | User, organization, role (`ADMIN` or `MEMBER`) |
| `Board`        | Work board                 | Title, organization, sections                  |
| `Section`      | Board column/list          | Title, board, issues                           |
| `Issue`        | Work item/card             | Title, description, section                    |

IDs are UUID strings. The current schema does not include issue ordering, assignment, due dates, comments, labels, or priority fields.

## 6. HTTP API reference

All routes except the authentication endpoints listed below use the authentication middleware.

### Authentication — `/api/auth`

| Method | Path      | Purpose                                    |
| ------ | --------- | ------------------------------------------ |
| `POST` | `/signup` | Create an account                          |
| `POST` | `/signin` | Verify credentials and set the auth cookie |
| `GET`  | `/me`     | Return the current user's ID and email     |
| `POST` | `/logout` | Clear the auth cookie                      |

### Organizations — `/api/organization`

| Method  | Path      | Purpose                                                  |
| ------- | --------- | -------------------------------------------------------- |
| `POST`  | `/`       | Create an organization; creator becomes admin            |
| `GET`   | `/`       | List organizations for the current user                  |
| `PATCH` | `/:orgId` | Update organization name and/or description (admin only) |

### Members — `/api/member`

| Method | Path      | Purpose                                                        |
| ------ | --------- | -------------------------------------------------------------- |
| `POST` | `/:orgId` | Add an existing account by email and set its role (admin only) |
| `GET`  | `/:orgId` | List members of an organization                                |

### Boards — `/api/board`

| Method  | Path               | Purpose                        |
| ------- | ------------------ | ------------------------------ |
| `POST`  | `/:orgId`          | Create a board (admin only)    |
| `GET`   | `/:orgId`          | List boards in an organization |
| `PATCH` | `/:orgId/:boardId` | Rename a board (admin only)    |

### Sections — `/api/section`

| Method | Path        | Purpose                   |
| ------ | ----------- | ------------------------- |
| `GET`  | `/:boardId` | List sections for a board |

Section creation, renaming, and deletion are handled through WebSocket events.

### Issues — `/api/issue`

| Method | Path              | Purpose                    |
| ------ | ----------------- | -------------------------- |
| `GET`  | `/:sectionId`     | List issues in a section   |
| `GET`  | `/board/:boardId` | List issues across a board |

Issue creation, updates, deletion, and movement are handled through WebSocket events.

## 7. WebSocket event reference

Client messages include a `type`, `boardId`, and, where needed, a `payload`. Shared event shapes are defined in `packages/types/index.ts`.

| Client event     | Payload                                        | Result                               |
| ---------------- | ---------------------------------------------- | ------------------------------------ |
| `join_room`      | `boardId`                                      | Subscribe the socket to a board room |
| `add_section`    | `title`                                        | Create a section                     |
| `update_section` | `sectionId`, `title`                           | Rename a section                     |
| `delete_section` | `sectionId`                                    | Delete a section                     |
| `add_issue`      | `sectionId`, `title`, `description`            | Create an issue                      |
| `update_issue`   | `sectionId`, `issueId`, `title`, `description` | Update an issue                      |
| `delete_issue`   | `sectionId`, `issueId`                         | Delete an issue                      |
| `move_issue`     | `issueId`, `sectionId`, `newSectionId`         | Move an issue to another section     |

Server broadcasts include `section_added`, `section_updated`, `section_deleted`, `Issue_Added`, `issue_updated`, `issue_deleted`, and `issue_moved`.

## 8. Local development setup

### Prerequisites

- Bun `1.4.2` (the repository declares this package manager version)
- Node.js `24` or newer (declared in the root package)
- PostgreSQL database

### Install dependencies

From the repository root:

```bash
bun install
```

### Configure environment

Create local environment files (do not commit them):

- `packages/db/.env`: set `DATABASE_URL` to the PostgreSQL connection string.
- `apps/Backend/.env`: set `JWT_SECRET` to a private signing secret. The database package loads its own `.env` file for `DATABASE_URL`.
- The frontend currently calls `http://localhost:3000/api` directly, so local development expects the API on port `3000`.

### Prepare the database

From `packages/db`, use the installed Prisma CLI to apply the checked-in migrations to the configured development database and generate the Prisma client. The schema, migration history, and Prisma configuration are in `packages/db/prisma/` and `packages/db/prisma7.config.ts`.

### Start the applications

Start the backend and frontend in separate terminals:

```bash
cd apps/Backend
bun run dev
```

```bash
cd apps/Frontend
bun run dev
```

The root defines Turborepo `dev`, `build`, `lint`, and `check-types` commands. Individual package scripts vary; for example, the backend defines `dev`, while the frontend defines `dev`, `build`, `lint`, and `preview`.

## 9. Build and package commands

Root scripts in `package.json`:

| Command               | Action                                             |
| --------------------- | -------------------------------------------------- |
| `bun run dev`         | Run workspace development tasks through Turbo      |
| `bun run build`       | Run workspace build tasks through Turbo            |
| `bun run lint`        | Run workspace lint tasks through Turbo             |
| `bun run check-types` | Run workspace type-check tasks through Turbo       |
| `bun run format`      | Format TypeScript and Markdown files with Prettier |

The frontend build runs TypeScript project compilation followed by Vite. The backend package currently has no build, lint, or type-check script of its own.

## 10. Access control summary

- Authentication uses a JWT in an HTTP-only cookie.
- API organization, member, board, section, and issue routes are mounted behind the auth middleware.
- Read and issue operations check organization membership.
- Board creation/renaming and section management require the `ADMIN` role.
- Adding members requires the `ADMIN` role.
- WebSocket section and issue listeners check membership; section changes also require an admin.

## 11. Known gaps and operational notes

These are observations about the current repository, not a complete security or production-readiness review:

- The frontend API URL and backend CORS origins are local-development values and need deployment configuration for other environments.
- The auth cookie is currently configured with `secure: false`; production HTTPS deployment should use environment-appropriate cookie settings.
- The checked-in landing page project notes mention security and permission control, but the implementation should receive a dedicated security review before being described as enterprise-grade.
- There are no tracked automated test files or CI workflow files in the repository at the time this guide was written.
- Board deletion, member removal/role changes, and richer task metadata are not present in the inspected routes/schema.
- The root README and app READMEs still contain starter-template content; this document is the project-specific overview.

## 12. Useful source locations

- Frontend routes: `apps/Frontend/src/App.tsx`
- API base URL: `apps/Frontend/src/lib/api.ts`
- Backend setup and CORS: `apps/Backend/src/index.ts`
- Authentication routes: `apps/Backend/src/routes/auth.route.ts`
- WebSocket setup: `apps/Backend/src/websocket.ts`
- WebSocket room handling: `apps/Backend/src/listeners/rooms.ts`
- Prisma schema: `packages/db/prisma/schema.prisma`
- Shared WebSocket types: `packages/types/index.ts`
