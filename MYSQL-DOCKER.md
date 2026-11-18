# MySQL database (Docker)

This project includes a MySQL 8.4 service named `db` in `docker-compose.yml`.

## Start it

**Windows:** double-click `start-db.bat`, or run:

```powershell
docker compose up -d db
```

**macOS/Linux:** run:

```bash
./start-db.sh
```

The first run creates `.env` from `.env.example` if it does not already exist. Edit `.env` to set your own passwords. Docker Compose creates the `glowfall_encyclopedia` database automatically from `MYSQL_DATABASE` when the MySQL data volume is initialized.

## Defaults for local development

- Host: `localhost`
- Port: `3306`
- Database: `glowfall_encyclopedia`
- Username: `glowfall_user`
- Password: `glowfall_password`
- Root password: `rootpassword`

Change these values in `.env` before using the database beyond local development.

## Useful commands

```bash
docker compose ps
docker compose logs -f db
docker compose down
```

The named volume `glowfall_mysql_data` keeps database data when the container is stopped or removed with `docker compose down`. To delete the database data as well, run `docker compose down -v` (this is destructive).
