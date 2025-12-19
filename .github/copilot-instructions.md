# Redoc - AI Agent Guidelines

## Architecture Overview

This is a **full-stack monorepo** with three main components:

- **API** (`api/`): NestJS backend with Prisma ORM + MySQL
- **Web** (`web/`): Svelte frontend with Vite + TailwindCSS
- **Infrastructure**: Docker Compose with Traefik reverse proxy

All services run in Docker containers orchestrated via `docker-compose.yml`. Traefik routes requests: frontend on `/` and API on `/api/*`.

## Critical Workflow Commands

### Initial Setup Sequence (IMPORTANT)

```bash
make up                    # Start all containers
make grant-db-privileges   # REQUIRED before migrations - grants shadow DB privileges
make db-migrate           # Run Prisma migrations
make seed                 # Optional: seed with admin@redoc.com
```

**Why the privilege grant?** Prisma requires `CREATE` privileges on `prisma_migrate_shadow_db_%` for migration testing. See `docker/grant-privileges.sql`.

### Development Commands

- `make shapi` / `make shweb` - Shell into containers (NOT `docker exec` - these handle user permissions)
- `make api-logs` / `make web-logs` - Tail logs
- `make restart-api` / `make restart-web` - Restart individual services
- `make console` - Open Prisma Studio on port 5555
- `make reset-db` - Wipe and rebuild database

### After Schema Changes

```bash
# 1. Edit api/prisma/schema.prisma
# 2. Run:
make db-migrate   # Creates migration + regenerates client
```

## Project-Specific Conventions

### API Patterns (NestJS)

- **Global prefix**: All routes are `/api/*` (see `api/src/main.ts`)
- **Database access**: Inject `PrismaService` (never instantiate `PrismaClient` directly)
- **Validation**: Global `ValidationPipe` enabled with `whitelist: true` - DTOs auto-strip unknown fields
- **CORS**: Enabled for all origins in development

Example controller:

```typescript
constructor(private readonly prisma: PrismaService) {}

async findAll() {
  return this.prisma.user.findMany() // Use injected service
}
```

### Frontend Patterns (Svelte)

- **API calls**: Use `axios` - base URL should target `/api` (Traefik handles routing)
- **Styling**: TailwindCSS configured, not custom CSS modules
- **Dev server**: HMR on custom port `24678` (Docker port mapping for host access)

### Database & Prisma

- **Migrations**: Always use `make db-migrate` (not `npx prisma migrate dev` directly - container permissions)
- **Seeding**: Defined in `api/prisma/seed.ts` - creates `admin@redoc.com` user
- **Schema location**: `api/prisma/schema.prisma`

### Docker & Environment

- **Container naming**: `${COMPOSE_PROJECT_NAME}-{service}-1` (e.g., `redoc-api-1`)
- **Permissions**: Makefile commands use `$(id -u):$(id -g)` to avoid root-owned files
- **Data persistence**: MySQL data stored in `.data/mysql` (gitignored)
- **Auto-install**: Containers run `yarn install` on startup - no need to install manually

## Code Style

Enforced via `.prettierrc.js`:

- Single quotes, no semicolons
- 120 char line width
- Trailing commas
- Arrow function parens: `avoid` → `x => x` not `(x) => x`

Run `make shapi` then `yarn format` or `make shweb` then `yarn format`.

## Key Files Reference

- `docker-compose.yml` - Service definitions, environment variables, Traefik labels
- `Makefile` - All development commands (preferred over direct docker/npm commands)
- `api/src/main.ts` - NestJS bootstrap with global config (prefix, CORS, validation)
- `api/src/prisma.service.ts` - Database connection service (lifecycle-managed)
- `web/vite.config.ts` - HMR configuration for Docker environment

## Common Gotchas

1. **Database connection errors**: Run `make grant-db-privileges` first
2. **Port conflicts**: Default ports are 80 (Traefik), 3306 (MySQL), 5555 (Prisma Studio)
3. **Permission issues**: Always use `make` commands, not direct `docker exec`
4. **HMR not working**: Check `CHOKIDAR_USEPOLLING=true` in `docker-compose.yml` web service
5. **API routes not found**: Ensure controller routes don't include `/api` prefix (already set globally)
