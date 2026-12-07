.PHONY: setup up down logs test build

setup:
	cp .env.example .env

up:
	docker compose up --build

down:
	docker compose down

logs:
	docker compose logs -f

test:
	docker compose run --rm backend pytest

build:
	docker compose build

