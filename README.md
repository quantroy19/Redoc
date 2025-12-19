# Redoc

A full-stack application with NestJS backend, Svelte frontend, and MySQL database for items management.

![Redoc Demo](demo/demo.gif)

## Prerequisites

- Docker & Docker Compose
- Make

## Quick Start (A-Z Setup)

Follow these steps in order to set up the project from scratch:

### 1. Clone the repository

```bash
git clone <repository-url>
cd Redoc
```

### 2. Create environment files

```bash
# Root environment
cp .env.example .env

# API environment (includes database and S3 config)
cp api/.env.example api/.env

# Web environment
cp web/.env.example web/.env
```

**Important**: Edit `api/.env` to configure S3 storage:

- For local development with MinIO, keep default values

### 3. Start all services

```bash
make up
```

This starts MySQL, API (NestJS), and Web (Svelte) containers.

### 4. Grant database privileges (REQUIRED)

```bash
make grant-db-privileges
```

This is essential for Prisma migrations to work.

### 5. Run database migrations

```bash
make db-migrate
```

### 6. (Optional) Seed database

```bash
make seed
```

Creates items

### 7. Setup S3 Storage (MinIO)

MinIO is already configured in `docker-compose.yml` and runs automatically.

**Access MinIO Console**: http://minio.localhost:9000 (login: `minio` / `miniostorage`)

**Create bucket via UI**:

1. Click **"Create Bucket"** button
2. Enter bucket name: `images`
3. Click **"Create Bucket"**

**Set public access** (for local development only):

1. Click on the `images` bucket
2. Go to **"Access"** tab in the left sidebar
3. Click **"Anonymous"** sub-tab
4. Click **"Add Access Rule"** button
5. Set **Prefix**: `*`
6. Set **Access**: `readonly`
7. Click **"Save"**

This allows all uploaded images to be publicly accessible.

### 8. Access the application

- **Frontend**: http://localhost
- **API**: http://localhost/api
- **Prisma Studio**: Run `make console` and visit http://localhost:5555
- **Minio**: http://minio.localhost:9000

## Development Commands

### Service Management

- `make up` - Start all services
- `make down` - Stop all services
- `make restart` - Restart all services
- `make restart-api` - Restart API only
- `make restart-web` - Restart web only

### Database

- `make db-migrate` - Run Prisma migrations
- `make grant-db-privileges` - Grant required DB privileges
- `make seed` - Seed database with initial data
- `make reset-db` - Wipe and rebuild database
- `make console` - Open Prisma Studio (port 5555)

### Debugging

- `make api-logs` - View API logs
- `make web-logs` - View web logs
- `make shapi` - Shell into API container
- `make shweb` - Shell into web container

### Cleanup

- `make devclean` - Stop services and remove all data

## Project Structure

```
.
├── api/                 # NestJS Backend
│   ├── prisma/          # Database schema and migrations
│   └── src/             # Source code
├── web/                 # Svelte Frontend
│   └── src/             # Source code
├── docker-compose.yml   # Docker services configuration
├── Makefile             # Development commands
```

## Tech Stack

- **Backend**: NestJS, Prisma ORM, MySQL, TypeScript
- **Frontend**: Svelte 4, Vite, TailwindCSS, TypeScript
- **DevOps**: Docker Compose, Traefik (Reverse Proxy)

## Development Workflow

### Making Schema Changes

1. Edit `api/prisma/schema.prisma`
2. Run `make db-migrate` to create migration and regenerate Prisma client

### Adding Dependencies

- API: `make shapi` → `yarn add <package>`
- Web: `make shweb` → `yarn add <package>`

Containers auto-install dependencies on startup.

## Architecture Notes

- **Reverse Proxy**: Traefik routes requests (frontend on `/`, API on `/api/*`)
- **API Prefix**: All NestJS routes are automatically prefixed with `/api`
- **Database**: MySQL with Prisma ORM
- **Storage**: S3-compatible storage (MinIO for local dev)
- **Permissions**: Always use `make` commands to avoid permission issues

## Troubleshooting

### Database connection errors

Run `make grant-db-privileges` before migrations.
