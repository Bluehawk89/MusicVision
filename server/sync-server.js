/**
 * MusicVision Watch Party Sync Server
 * Lightweight WebSocket room relay for real-time play, pause, seek & channel sync.
 *
 * Run locally: npm install && npm start
 * Deploy free: Render, Railway, or Fly.io (set PORT env var if needed).
 */

const http = require("http");
const { WebSocketServer } = require("ws");

const PORT = Number(process.env.PORT || 8080);
const rooms = new Map(); // roomId -> { state, clients: Set<WebSocket> }

function getOrCreateRoom(roomId) {
  let room = rooms.get(roomId);
  if (!room) {
    room = {
      state: { ch: "y1981", id: null, t: 0, playing: true, updatedAt: Date.now() },
      clients: new Set()
    };
    rooms.set(roomId, room);
  }
  return room;
}

function effectiveState(room) {
  const s = room.state;
  const elapsed = s.playing ? Math.max(0, (Date.now() - s.updatedAt) / 1000) : 0;
  return {
    type: "sync",
    ch: s.ch,
    id: s.id,
    t: Math.floor((s.t || 0) + elapsed),
    playing: Boolean(s.playing),
    viewers: room.clients.size
  };
}

function broadcast(room, payload, exclude = null) {
  const msg = JSON.stringify(payload);
  for (const ws of room.clients) {
    if (ws !== exclude && ws.readyState === 1) {
      ws.send(msg);
    }
  }
}

const server = http.createServer((req, res) => {
  if (req.url === "/health" || req.url === "/") {
    res.writeHead(200, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" });
    res.end(JSON.stringify({ ok: true, service: "musicvision-sync", rooms: rooms.size }));
    return;
  }
  res.writeHead(404);
  res.end("Not found");
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws, req) => {
  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const roomId = (reqUrl.searchParams.get("room") || "lobby").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32) || "lobby";
  const room = getOrCreateRoom(roomId);
  room.clients.add(ws);

  // Send current authoritative state to the newly joined viewer
  ws.send(JSON.stringify(effectiveState(room)));
  broadcast(room, { type: "viewers", viewers: room.clients.size }, ws);

  ws.on("message", (raw) => {
    try {
      const msg = JSON.parse(String(raw));
      if (msg.type === "update") {
        room.state = {
          ch: typeof msg.ch === "string" ? msg.ch : room.state.ch,
          id: typeof msg.id === "string" ? msg.id : room.state.id,
          t: Math.max(0, Number(msg.t) || 0),
          playing: Boolean(msg.playing),
          updatedAt: Date.now()
        };
        broadcast(room, effectiveState(room), ws);
      } else if (msg.type === "ping") {
        ws.send(JSON.stringify(effectiveState(room)));
      }
    } catch (_) {}
  });

  ws.on("close", () => {
    room.clients.delete(ws);
    if (room.clients.size === 0) {
      rooms.delete(roomId);
    } else {
      broadcast(room, { type: "viewers", viewers: room.clients.size });
    }
  });
});

server.listen(PORT, () => {
  console.log(`MusicVision sync server listening on port ${PORT}`);
});
