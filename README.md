# Redoc

A full-stack application with NestJS backend, Svelte frontend, and MySQL database.

## Prerequisites

- Docker and Docker Compose
- Make
- Yarn

## Getting Started

### 1. Setup Environment

Copy the example environment file:

```bash
cp .env.example .env
```

### 2. Start Development Environment

```bash
make up
```

### 3. Run Database Migrations

First, grant necessary database privileges:

```bash
make grant-db-privileges
```

Then run migrations:

```bash
make db_migrate
```

### 4. Seed Database (Optional)

```bash
make seed
```

## Available Commands

### Docker Management

- `make up` - Start all services
- `make down` - Stop all services
- `make restart` - Restart all services
- `make restart-web` - Restart web service only
- `make restart-api` - Restart API service only

### Shell Access

- `make shweb` - Access web container shell
- `make shapi` - Access API container shell

### Database Management

- `make migrate` - Run database migrations
- `make reset-db` - Reset database
- `make console` - Open Prisma Studio
- `make seed` - Seed database with initial data

### Logs

- `make web-logs` - View web logs
- `make api-logs` - View API logs

### Development

- `make install` - Install dependencies in containers
- `make devclean` - Clean all data and stop services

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

### Backend

- NestJS
- Prisma ORM
- MySQL
- TypeScript

### Frontend

- Svelte 4
- Vite
- TailwindCSS
- TypeScript

### DevOps

- Docker & Docker Compose
- Traefik (Reverse Proxy)
- Makefile for task automation

## Development

The application uses hot-reload for both frontend and backend. Any changes you make will automatically be reflected.

### API Development

The API runs on port 3000 with a global `/api` prefix. Access it at:

- http://localhost:3000/api

### Frontend Development

The web app runs on port 5173 (internally) but is accessible through Traefik at:

- http://localhost:3000

## Database

Use Prisma Studio for a GUI:

```bash
make console
```
