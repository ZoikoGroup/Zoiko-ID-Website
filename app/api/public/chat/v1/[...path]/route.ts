import { createAssistantProxy, upstreamFromEnv } from "@/lib/assistant-proxy";
import { handleLocalAssistant } from "@/lib/assistant-local";

/** Same-origin relay to the public assistant service. Public and unauthenticated by design: it carries no Zoiko iD session, token or
 * cookie. The allowlist (routes, methods, headers, the one session cookie) lives in `lib/assistant-proxy.ts`. Runs at request time.
 * Fails closed: when ZID_ASSISTANT_API_URL is not set, the ungoverned built-in assistant in `lib/assistant-local.ts` answers only outside
 * production, or when ZID_ASSISTANT_LOCAL_FALLBACK=1 is set explicitly. Otherwise the widget gets a 503 and shows its unavailable state. */
function localFallbackAllowed(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.ZID_ASSISTANT_LOCAL_FALLBACK === "1";
}

async function relay(req: Request, ctx: { params: Promise<{ path: string[] }> }): Promise<Response> {
  const { path } = await ctx.params;
  if (!process.env.ZID_ASSISTANT_API_URL?.trim()) {
    if (localFallbackAllowed()) return handleLocalAssistant(req, path);
    return Response.json(
      { error: { code: "UNAVAILABLE", message: "The assistant is not available right now." } },
      { status: 503, headers: { "cache-control": "no-store" } },
    );
  }
  const proxy = createAssistantProxy({
    upstream: upstreamFromEnv(process.env.ZID_ASSISTANT_API_URL),
    secureCookies: process.env.NODE_ENV === "production" ? true : undefined,
  });
  return proxy(req, path);
}

export const GET = relay;
export const POST = relay;
export const DELETE = relay;
