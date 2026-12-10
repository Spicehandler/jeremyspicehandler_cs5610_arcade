# The Arcade (frontend)

The SvelteKit frontend for the Arcade. It includes a mini crossword, 2048, and two-player Battleship, plus account signup and login.

Battleship talks to a separate backend, [`spicehandler-arcade-api`](https://github.com/), which stores accounts and games and enforces the game rules. Game logic shared by both sides comes from the npm package [`@spicehandler/arcade-core`](https://www.npmjs.com/package/@spicehandler/arcade-core).

Built with Svelte 5 and SvelteKit 3, using `adapter-node`.

## Running locally

You need the API running first, since Battleship and login depend on it.

1. **Start the API** in its own terminal (see the API repo's README). It runs on `http://localhost:3000`.
2. **Install dependencies** in this repo:
   ```bash
   npm install
   ```
3. **Create a `.env` file** in the project root (it is gitignored):
   ```
   API_URL=http://localhost:3000
   ```
4. **Start the dev server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`.

`API_URL` is declared in `src/env.js`, which SvelteKit 3 requires before an environment variable can be used. If you change `.env`, restart the dev server.

## Pages

| Path | What it is |
|---|---|
| `/` | Home |
| `/crossword` | Mini crossword |
| `/2048` | 2048 |
| `/aboutme`, `/contact` | About and contact pages |
| `/register` | Create an account (with password confirmation) |
| `/login` | Log in |
| `/games/battleship` | Your games, open games to join, and a button to start a new one |
| `/games/battleship/{id}` | A single game: your fleet and the enemy board |

## How it talks to the API

The browser never calls the API directly. Every request goes through the SvelteKit server:

1. **Logging in** sets an `httpOnly` cookie named `session` holding the session token.
2. **`src/hooks.server.js`** runs on every request. It reads the cookie, asks the API who the user is (`GET /api/auth/me`), and stores the user on `event.locals`.
3. **`+layout.server.js`** passes the user to every page, so the navbar can show who is logged in.
4. **Page `load` functions and form actions** (in `+page.server.js` files) call the API through `src/lib/server/api.js`, which adds the token as an `Authorization: Bearer` header.

Logging out calls the API to delete the session, then deletes the cookie.

## Battleship

- Each square on the enemy board is a `<button>`, so the game can be played with the keyboard (Tab to a square, Enter to fire).
- Hits, misses, sunk ships, and your own ships each use a different icon shape, so they can be told apart without relying on color. Every square also has a text label for screen readers.
- Squares are disabled when it isn't your turn or when you've already fired there. The API enforces these rules too.
- There are no live updates in this version. Use the **Refresh** button to see your opponent's move.

## Building and deploying

```bash
npm run build   # builds into build/
node build      # runs the production server
```

On Render, the service uses:

- **Build command:** `npm install && npm run build`
- **Start command:** `node build`
- **Environment variables:**
  - `API_URL`: the deployed API's URL, with no trailing slash
  - `ORIGIN`: this site's own URL. `adapter-node` uses it to check that form submissions come from this site.
