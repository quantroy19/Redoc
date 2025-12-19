ifeq (,$(wildcard .env))
    $(shell cp .env.example .env)
endif

include .env
export $(shell sed 's/=.*//' .env)

up:
	USER=$$(id -u):$$(id -g) docker compose up -d --remove-orphans

install:
	@docker exec -it -u $$(id -u):$$(id -g) $(COMPOSE_PROJECT_NAME)-web-1 yarn install
	docker exec -it -u $$(id -u):$$(id -g) $(COMPOSE_PROJECT_NAME)-api-1 yarn install

down:
	docker compose down --remove-orphans

shweb:
	@docker exec -it -u $$(id -u):$$(id -g) $(COMPOSE_PROJECT_NAME)-web-1 sh

shapi:
	@docker exec -it -u $$(id -u):$$(id -g) $(COMPOSE_PROJECT_NAME)-api-1 sh

console:
	@docker exec -it -u $$(id -u):$$(id -g) $(COMPOSE_PROJECT_NAME)-api-1 npx prisma studio

web-logs:
	@docker logs -f $(COMPOSE_PROJECT_NAME)-web-1

api-logs:
	@docker logs -f $(COMPOSE_PROJECT_NAME)-api-1

devclean: down
	sudo rm -rf .data

grant-db-privileges:
	@docker exec -i $(COMPOSE_PROJECT_NAME)-mysql-1 mysql -u root -p$(DB_PASSWORD) < docker/grant-privileges.sql
	@echo "Database privileges granted successfully"

db-generate:
	@docker exec -it -u $$(id -u):$$(id -g) $(COMPOSE_PROJECT_NAME)-api-1 npx prisma generate


db-migrate:
	@docker exec -it -u $$(id -u):$$(id -g) $(COMPOSE_PROJECT_NAME)-api-1 npx prisma migrate dev

reset-db:
	@docker exec -it -u $$(id -u):$$(id -g) $(COMPOSE_PROJECT_NAME)-api-1 npx prisma migrate reset

restart:
	@docker restart $(COMPOSE_PROJECT_NAME)-web-1
	@docker restart $(COMPOSE_PROJECT_NAME)-api-1

restart-api:
	@docker restart $(COMPOSE_PROJECT_NAME)-api-1

restart-web:
	@docker restart $(COMPOSE_PROJECT_NAME)-web-1

seed:
	@docker exec -it -u $$(id -u):$$(id -g) $(COMPOSE_PROJECT_NAME)-api-1 yarn prisma:seed

db-drift:
	@docker exec -it -u $$(id -u):$$(id -g) $(COMPOSE_PROJECT_NAME)-api-1 npx prisma migrate diff --from-schema-datamodel prisma/schema.prisma --to-schema-datasource prisma/schema.prisma
