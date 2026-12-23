// Standalone chat service for the Zoiko iD website assistant.
//
// The website is a static export (no Next.js server), so nothing on it can answer /api/public/chat/v1/*. This small Node process does,
// using the same built-in assistant as the website source (lib/assistant-local.ts). The web server (Caddy) forwards that path to it.
// It changes nothing in the website build: Jenkins/`next build` never touch this folder.
//
// Needs Node 22.18+ (runs the TypeScript file directly). Configuration is by environment variables, see chat-service/README.md.
import { createServer } from "node:http";
import { Readable } from "node:stream";

import { assistantLocalEnabled, handleLocalAssistant } from "../lib/assistant-local.ts";

const PREFIX = "/api/public/chat/v1";
const PORT = Number(process.env.CHAT_PORT || 8210);
const HOST = process.env.CHAT_HOST || "127.0.0.1"; // loopback only: the web server in front is the only client

function toRequest(req) {
  // Behind Caddy the connection is plain http, but the visitor is on https: trust the proxy header so the session cookie gets `Secure`.
  const proto = String(req.headers["x-forwarded-proto"] || "http").split(",")[0].trim() === "https" ? "https" : "http";
  const url = `${proto}://${req.headers.host || "localhost"}${req.url}`;
  const hasBody = req.method !== "GET" && req.method !== "HEAD";
  return new Request(url, { method: req.method, headers: req.headers, body: hasBody ? Readable.toWeb(req) : undefined, duplex: "half" });
}

const server = createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url || "/", "http://localhost");
    if (pathname === "/health") {
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ ok: true, ai: assistantLocalEnabled() }));
      return;
    }
    if (pathname !== PREFIX && !pathname.startsWith(`${PREFIX}/`)) {
      res.writeHead(404, { "content-type": "application/json" }).end('{"error":{"code":"NOT_FOUND","message":"Not found."}}');
      return;
    }
    const segments = pathname.slice(PREFIX.length).split("/").filter(Boolean);
    const out = await handleLocalAssistant(toRequest(req), segments);
    const headers = {};
    out.headers.forEach((value, key) => {
      if (key !== "set-cookie") headers[key] = value;
    });
    const cookies = out.headers.getSetCookie();
    if (cookies.length) headers["set-cookie"] = cookies;
    res.writeHead(out.status, headers).end(Buffer.from(await out.arrayBuffer()));
  } catch {
    if (!res.headersSent) res.writeHead(503, { "content-type": "application/json", "cache-control": "no-store" });
    res.end('{"error":{"code":"UNAVAILABLE","message":"The assistant is unavailable.","correlation_id":null,"retry_after_s":null}}');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`zoiko-id chat service on http://${HOST}:${PORT}${PREFIX}  (AI provider key ${assistantLocalEnabled() ? "found" : "MISSING: set GROQ_API_KEY and/or GEMINI_API_KEY"})`);
});

for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => server.close(() => process.exit(0)));
