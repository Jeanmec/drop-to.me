# Frontend

The [drop-to.me](https://drop-to.me) site, built with Next.js 15 and exported as static files. It joins rooms through the [backend](../back/README.md) and sends files and messages through the [relay](../relay/README.md), encrypted with the Web Crypto API.

## Setup

You need Node.js 20 or later, Yarn 1, and a backend and a relay to connect to. From the repository root:

```sh
yarn install
cp front/.env.example front/.env
```

| Variable | Use |
| --- | --- |
| `NEXT_PUBLIC_BACKEND_URL` | Address of the backend. |
| `NEXT_PUBLIC_RELAY_URL` | WebSocket address of the relay, such as `wss://relay.example.org`. The terms of use name its host. |
| `NEXT_PUBLIC_WEBSITE_NAME` | Name of the site, shown on the page and in the terms of use. |
| `NEXT_PUBLIC_GITHUB_URL` | Optional. Repository linked from the footer, the questions and the terms of use. |
| `NEXT_PUBLIC_AUTHOR_GITHUB_URL` | Optional. Profile linked from the footer. |
| `NIXPACKS_NODE_VERSION` | Optional. Node.js version for a deployment with Nixpacks. |

The build fails if one of the first three is missing or malformed. The page leaves out the links whose variable is empty.

`next build` writes the `NEXT_PUBLIC_*` values into the generated files, so changing one takes a new build.

## Run

For development, from the repository root:

```sh
yarn dev:front
```

The site is on port 3000, or on 3001 if the backend already runs on 3000.

For production:

```sh
yarn build:front
yarn workspace front start
```

The build goes to `front/out`. The second command serves that folder on the port given by `PORT`, 3000 by default.

With Docker, from the repository root. The image is built with the values of `front/.env`:

```sh
docker build -f front/Dockerfile -t droptome-front .
docker run -p 3000:3000 droptome-front
```

Serve the site over HTTPS. Browsers provide the Web Crypto API to HTTPS pages and to `localhost` only, and the page shows "Disconnected" without it.

## Check the code

```sh
yarn workspace front run check
yarn workspace front run format:check
```

The first command runs ESLint and the TypeScript compiler, the second runs Prettier.

## Source folders

- `src/app`: the home page and the terms of use
- `src/components`: one folder per part of the page
- `src/services`: Socket.IO session, relay links, encryption and transfers
- `src/stores`: application state, in zustand stores
- `src/schemas`: zod schemas of the messages browsers exchange
- `src/styles`: theme and global styles
