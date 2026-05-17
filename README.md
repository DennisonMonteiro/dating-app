# Dating App

Work in progress. Project built while following the Udemy course [Build an app with ASP.NET Core and Angular from scratch](https://www.udemy.com/course/build-an-app-with-aspnet-core-and-angular-from-scratch/).

## Stack

- **API** — ASP.NET Core (.NET 10) with Entity Framework Core and SQLite
- **Client** — Angular 21 with Tailwind CSS and DaisyUI

## Requirements

- [Docker](https://www.docker.com/products/docker-desktop) with Docker Compose

## Running the project

```bash
docker compose up -d --build
```

| Service | URL                       |
|---------|---------------------------|
| Client  | http://localhost:4200     |
| API     | http://localhost:5000/api |

The database is persisted in a Docker named volume. Stopping the containers does not delete any data.

```bash
# Stop containers (data is preserved)
docker compose down

# Stop containers and remove the database volume
docker compose down -v
```
