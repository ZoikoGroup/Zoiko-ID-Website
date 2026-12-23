# Chat service (website assistant backend)

The website is a **static export**, so it cannot answer `/api/public/chat/v1/*` itself. This small Node service does. It runs the same
built-in assistant as the website source (`lib/assistant-local.ts`) and the web server forwards the chat path to it.
Nothing about the website build or its pages changes: `next build` and Jenkins ignore this folder.

> This is the built-in, ungoverned assistant (answers come from the AI provider, not from approved signed content; no sales/support intake).
> It is a stop-gap until the governed assistant service is deployed. To switch over later, point the same Caddy rule at that service.

## Run it on the web VM (34.67.225.106)
Needs **Node 22.18 or newer** (it runs the TypeScript file directly; no build step, no `npm install`).

1. Get the repo on the VM (for example `/srv/zoiko-chat`) with `git pull` of `main`.
2. `cp chat-service/env.example chat-service/.env` and fill in the production keys and `ASSISTANT_SESSION_SECRET`.
3. Start it (see the systemd unit below for keeping it running):
   ```
   node --no-warnings --env-file=chat-service/.env chat-service/server.mjs
   ```
   It prints `zoiko-id chat service on http://127.0.0.1:8210/api/public/chat/v1 (AI provider key found)`.
4. Check: `curl http://127.0.0.1:8210/health` returns `{"ok":true,"ai":true}`.

### systemd (`/etc/systemd/system/zoiko-chat.service`)
```
[Unit]
Description=Zoiko iD website chat service
After=network.target

[Service]
WorkingDirectory=/srv/zoiko-chat
ExecStart=/usr/bin/node --no-warnings --env-file=chat-service/.env chat-service/server.mjs
Restart=always
User=www-data

[Install]
WantedBy=multi-user.target
```
`systemctl enable --now zoiko-chat`

## Caddy (inside the zoikoid.com site block)
```
handle /api/public/chat/v1/* {
    reverse_proxy 127.0.0.1:8210
}
```
Keep this above the block that serves the static files. Then `systemctl reload caddy`. Caddy already sends `X-Forwarded-Proto`, which the service uses to mark the session cookie `Secure`.

## Verify
- `https://zoikoid.com/api/public/chat/v1/bootstrap` returns JSON (`"enabled":true`).
- Open the site, open the assistant, ask a question.

## Notes
- Binds to `127.0.0.1` only; do not expose port 8210.
- Sessions and rate limits are kept in memory: a restart resets them.
- Update: `git pull` and `systemctl restart zoiko-chat`.
