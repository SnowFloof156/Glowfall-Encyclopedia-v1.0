# Glowfall: Player's Encyclopedia

A small Spring Boot + MySQL web application to use as the starting point for the PRO 150 project.

## What is included

- A simple homepage with Characters, Weapons, Items, and Enemies navigation.
- A Characters page with a placeholder API endpoint at `GET /api/characters`. It returns an empty list until you add your own table and SQL query.
- MySQL connection configuration with an empty `schema.sql` file ready for your own table definitions. Automatic SQL initialization is disabled so the app does not expect tables to exist yet.
- Plain HTML, CSS, and JavaScript in `src/main/resources/static` so the frontend is easy to edit.
- Empty states and a refresh button when no character records exist or the database cannot be reached.

The Weapons, Items, and Enemies pages are placeholders for later development. Administrator login and editing are not included yet.

## Requirements

- Java 21 or newer
- Docker Desktop with Docker Compose
- The included Maven wrapper (`mvnw.cmd` on Windows)

## Run the database

From the project folder, run:

```powershell
docker compose up -d db
```

The database is exposed on **localhost:3308** by default, so it does not conflict with a local MySQL server using port 3306. Change `MYSQL_PORT` in `.env` if you need another host port. The container still uses port 3306 internally.

## Run the web application

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

Open [http://localhost:8080](http://localhost:8080) in Chrome, Firefox, or Edge.

## Useful database commands

```powershell
docker compose ps
docker compose logs -f db
docker compose down
```

The named Docker volume keeps database data when the container is stopped. To delete the database and all its data, run `docker compose down -v`.

## Main files to build on

- `src/main/resources/static/index.html` — page structure and navigation
- `src/main/resources/static/styles.css` — basic appearance
- `src/main/resources/static/app.js` — page interactions and API request
- `src/main/java/com/example/demo/character/CharacterController.java` — character API endpoint
- `src/main/java/com/example/demo/character/CharacterRecord.java` — data returned by the API
- `src/main/resources/schema.sql` — add your own database table definitions here
