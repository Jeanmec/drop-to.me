<p align="center">
  <a href="https://drop-to.me">
    <img src="./front/public/favicon.svg" width="120" alt="Drop-to.me logo" />
  </a>
</p>

<h1 align="center">
  <a href="https://drop-to.me">Drop-to.me</a>
</h1>

Drop-to.me sends files and messages from one browser to another, without an account or anything to install.

Open [drop-to.me](https://drop-to.me) on two devices of the same network and they find each other. On different networks, type the same six-character room code on both devices. The code then becomes part of the address (`?room=XXXXXX`), so you can also invite someone by sending them the link.

Files and messages are encrypted in the browser that sends them and decrypted in the one that receives them. They go through a relay that cannot read them.

## How it works

1. The browser draws a random peer ID and connects to the backend over Socket.IO. The backend puts it in the room of its public IP address, or in the one whose code it gives.
2. The backend tells the browsers of a room who else is there and passes on the public keys they exchange.
3. Each pair of browsers derives its encryption keys from those public keys (ECDH P-256, then AES-GCM). Both then open a WebSocket to the relay with a token signed by the backend.
4. The relay matches the two connections and forwards every frame. Files travel in 16 KiB chunks that the receiver acknowledges.

```mermaid
flowchart LR
  A[Browser A] <-->|rooms, public keys| B[Backend]
  B <-->|rooms, public keys| C[Browser B]
  A <-->|encrypted files and messages| R[Relay]
  R <-->|encrypted files and messages| C
```

## What is stored

The backend saves one row in PostgreSQL for each connection, chat message and file transfer, with its date and, for a transfer, its size. The statistics on the site are the totals of those rows.

It never receives the files, their names or the text of the messages. It does not save IP addresses either: the room of a network is a keyed hash of its public address, kept in memory with the list of connected browsers.

## Repository

This is an Nx monorepo with Yarn workspaces.

| Folder | Contents |
| --- | --- |
| [`front`](./front/README.md) | The site, built with Next.js 15 and exported as static files |
| [`back`](./back/README.md) | The NestJS 11 server: rooms, key exchange, relay tokens and statistics |
| [`relay`](./relay/README.md) | The WebSocket server that connects two browsers |
| `libs/shared` | The types of the Socket.IO events and of the relay, and the rules for room codes |

## Run it locally

You need Node.js 20 or later, Yarn 1 and a PostgreSQL database.

```sh
yarn install
cp back/.env.example back/.env
cp front/.env.example front/.env
cp relay/.env.example relay/.env
```

In `back/.env`, point `DATABASE_URL` at an empty database: the backend creates its tables when it starts. Use the same `RELAY_AUTH_SECRET` in `back/.env` and `relay/.env`.

Start the backend first. It takes port 3000, so Next.js moves the site to port 3001, the origin that `back/.env.example` allows.

```sh
yarn dev:back
```

In a second terminal, start the relay:

```sh
yarn build:relay
yarn nx start relay
```

In a third one, start the site, then open `http://localhost:3001` in two tabs:

```sh
yarn dev:front
```

## License

[MIT](./LICENSE)
