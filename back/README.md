# Backend

The server of [drop-to.me](https://drop-to.me), written with NestJS. It groups browsers into rooms, passes on the public keys they exchange, signs the tokens the [relay](../relay/README.md) asks for and keeps the statistics in PostgreSQL. Browsers talk to it over Socket.IO. Files and messages do not go through it.

## Setup

You need Node.js 20 or later (the Docker images use 22), Yarn 1 and PostgreSQL. From the repository root:

```sh
yarn install
cp back/.env.example back/.env
```

| Variable | Use |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. The server does not start without it. |
| `RELAY_AUTH_SECRET` | Secret shared with the relay, used to sign its tokens. The server does not start without it. |
| `IP_HASH_SECRET` | Key of the hash that turns a public IP address into a room. Without it, the server draws a new key at each start. |
| `CORS_ACCEPTED_ORIGINS` | Origin allowed to call the HTTP routes. Without it, every origin is refused. |
| `PORT` | Listening port, 3000 by default. |
| `NODE_ENV` | Set to `production`, it stops TypeORM from changing the tables at startup. |

The server reads these variables from its environment. Nx and Docker Compose load `back/.env` for it, but a bare `node` command does not.

## Run

For development, from the repository root:

```sh
yarn dev:back
```

For production, build the server, then start it with the variables set in its environment:

```sh
yarn build:back
node back/dist/main
```

With Docker Compose, from `back/`:

```sh
docker compose up --build
```

With Docker alone, from the repository root, because the image also builds `libs/shared`:

```sh
docker build -f back/Dockerfile -t droptome-back .
docker run --env-file back/.env -p 3000:3000 droptome-back
```

## Database

TypeORM creates the tables from the entities in `src/stats/entities` when the server starts. With `NODE_ENV=production` it leaves the database alone, so a new database needs one start without that value.

If the type of a column has changed, TypeORM drops the column and adds it again. When the table already has rows, the server then fails to start and logs `Unable to connect to the database`. Alter the column by hand before you start the new version. For example, a database created while `fileSize` was an `integer` needs:

```sql
ALTER TABLE file_transfers ALTER COLUMN "fileSize" TYPE bigint;
```

## Rooms

A browser joins the room of its network, identified by an HMAC of its public IP address, or the room of a six-character code. Rooms and peer IDs stay in memory. After a restart they are empty, and the browsers join again by themselves.

Android freezes a page left behind its file picker and may cut its connection. An Android browser tells the server when its user is choosing a file. If it disconnects meanwhile, the server keeps its place in the room for two minutes.

## Relay tokens

A browser that is in a room asks for a token each time it opens a link. The token is the expiry time in epoch milliseconds, one minute ahead, followed by a dot and the base64url HMAC-SHA256 of that expiry under `RELAY_AUTH_SECRET`. The relay checks it with the same secret.

## Source folders

- `src/signal`: Socket.IO gateway, peer ID ownership, held places and relay tokens
- `src/stats`: statistics entities and service
- `src/database`: PostgreSQL connection
