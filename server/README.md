# MusicVision Watch Party Sync Server

Tiny Node.js WebSocket relay that keeps **channel changes, play, pause, and seek** synced live across every viewer in a `?room=<code>` Watch Party.

## Run Locally

```bash
cd server
npm install
npm start
```

Runs on `ws://localhost:8080` (health check at `http://localhost:8080/health`).

## Deploy Free (Render / Railway / Fly.io)

1. Point the service root directory to `server/`.
2. Build command: `npm install`
3. Start command: `npm start`
4. Copy your deployed `wss://your-app.onrender.com` URL into **MusicVision → `⚙` Settings → `WATCH PARTY SERVER`**.
5. Click **`SHARE`** to generate a live `?room=...` link — anyone who opens it stays synced automatically!
