# Relay

The WebSocket server that carries files and messages between two browsers of [drop-to.me](https://drop-to.me). It pairs the two connections that present the same link ID, then forwards every frame from one to the other. It stores and logs nothing.

Browsers encrypt everything before they send it (ECDH P-256 key agreement through the backend, then AES-GCM), so the relay only sees ciphertext.

## Setup

You need Node.js 20 or later and Yarn 1.

| Variable | Use |
| --- | --- |
| `RELAY_AUTH_SECRET` | Same value as in the [backend](../back/README.md), which signs the tokens with it. The relay does not start without it. |
| `PORT` | Listening port, 8080 by default. |
| `HOST` | Listening address, every interface by default. Use `127.0.0.1` if the TLS proxy runs on the same machine. |

## Run

From the repository root:

```sh
yarn install
yarn build:relay
RELAY_AUTH_SECRET=xxx node relay/dist/main
```

For development, copy `relay/.env.example` to `relay/.env`. `yarn nx start relay` then starts the same build with those variables.

A server only needs `relay/dist`, the `ws` and `zod` packages, and the built shared library (`libs/shared/package.json` and `libs/shared/dist`) as `node_modules/@droptome/shared`.

## TLS

The site is served over HTTPS, and from such a page browsers only open `wss://` connections. Put a proxy that terminates TLS in front of the relay. With Caddy, which obtains and renews the certificate itself:

```
relay.example.org {
	reverse_proxy 127.0.0.1:8080
}
```

The site is then built with `NEXT_PUBLIC_RELAY_URL=wss://relay.example.org`.

## Protocol

1. The browser asks the backend for a token, opens the WebSocket and sends one text frame, `{"linkId":"…","token":"…"}`. The token is valid for one minute. It holds the expiry time in epoch milliseconds, a dot, and the base64url HMAC-SHA256 of that expiry under `RELAY_AUTH_SECRET`.
2. When the second browser of the link arrives, the relay sends the text frame `paired` to both.
3. From then on, every frame goes unchanged to the other browser. When one side closes, the relay closes the other.

The relay closes a connection whose token is invalid or expired, that sends another frame before `paired`, or that sends a frame over 1 MiB. At most 256 connections wait for their pair. One more closes the one that has waited the longest.
