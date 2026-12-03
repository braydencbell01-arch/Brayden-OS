# Ballknowledgion

Retro soccer ball-knowledge game inspired by Krillion. One featured 10-question daily game, rarity scoring from tap-in to Puskas, party lobbies (code / text / QR), and daily + all-time leaderboards.

```bash
npm install
npm run dev
```

Requires Postgres in production (`cursor-app.json` + `migrations/`). Locally the app uses PGlite when `DATABASE_URL` is unset.
