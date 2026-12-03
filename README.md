# Glowfall: Player's Encyclopedia

A small Spring Boot + MySQL web application for browsing the Glowfall encyclopedia.

## What is included

- Four working sections: Characters, Weapons, Items, and Armors.
- Database-backed API endpoints: `GET /api/Characters`, `/api/weapons`, `/api/items`, and `/api/armors`.
- Each endpoint reads every column from its matching MySQL table. The website automatically displays the record name and all other non-empty fields, so the JavaScript does not need to be rewritten when table columns change.
- Optional record images using an `image_path` or `image_url` column. Store paths relative to the website, for example `images/heroes/Axel.png` or `images/weapons/Bluebolt.png`.
- Existing image assets are served from `src/main/resources/static/images`.
- Clear empty-table and database-error messages, plus a Refresh button.

## Database tables expected

The application connects to the database configured in `src/main/resources/application.properties` and expects these exact table names:

- `Characters`
- `Weapons`
- `Items`
- `Armors`

The website reads each table dynamically and does not require a particular primary-key column name. For best display results, use `full_name` or `name` for the record title. An optional `image_path` or `image_url` column can contain a path such as `images/armors/BronzeShield.png`.

The project does not automatically create or alter these tables. Connect it to your existing database and make sure the four tables exist before loading the sections. `schema.sql` is intentionally not used to overwrite an existing database schema.

## Configure and run MySQL

1. Copy `.env.example` to `.env` in the project folder.
2. Set the database name, username, password, and host port to match your MySQL setup. The default Docker host port is `3308` (the container still uses port `3306`).
3. Start the included MySQL container if you are using Docker:

```powershell
docker compose up -d db
```

If your tables are already in another MySQL server, update the connection settings in `src/main/resources/application.properties` instead of starting the included database. Docker Compose reads `.env`, but Spring Boot does not automatically load that file. When launching from IntelliJ, either edit the datasource values in `application.properties` or add `MYSQL_PORT`, `MYSQL_DATABASE`, `MYSQL_USER`, and `MYSQL_PASSWORD` to the Run Configuration environment variables. Do not use the example credentials outside local development.

## Important: apply the character display fix

The old starter project included a placeholder `CharacterController` that returned an empty list (`[]`). The updated project removes that placeholder and uses `EncyclopediaController` to read the actual MySQL `Characters` table. **Replace the old project folder with this complete project** rather than copying only the website files. Keep your existing MySQL port and credentials in `application.properties`; this update does not require changing ports.

After opening the replacement folder in IntelliJ, stop any previously running Spring Boot process, reload the Maven project, then run `DemoApplication` again. This avoids continuing to use the old placeholder controller from an already-running application.

## Run the web application

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

Open [http://localhost:8080](http://localhost:8080).

## Useful database commands

```powershell
docker compose ps
docker compose logs -f db
docker compose down
```

The named Docker volume keeps database data when the container is stopped. `docker compose down -v` deletes the database volume and its data.

## Main files

- `src/main/java/com/example/demo/encyclopedia/EncyclopediaController.java` — database API for all four tables
- `src/main/resources/application.properties` — MySQL connection settings
- `src/main/resources/static/index.html` — page structure and navigation
- `src/main/resources/static/app.js` — section navigation and dynamic record display
- `src/main/resources/static/styles.css` — appearance
- `src/main/resources/static/images/` — images served by the website
