import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { SITE_URL } from "./lib/seo";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

const canonicalSite = new URL(SITE_URL);
const apexHost = canonicalSite.hostname.replace(/^www\./, "");

function canonicalRedirect(request: Request): Response | null {
  const url = new URL(request.url);
  // Redirect only the production apex, not preview or local hosts.
  if (apexHost === canonicalSite.hostname || url.hostname !== apexHost) return null;

  url.protocol = canonicalSite.protocol;
  url.host = canonicalSite.host;
  url.port = canonicalSite.port;
  return Response.redirect(url.toString(), 308);
}

// Exclude noncanonical hosts and API endpoints from indexing.
function applyRobotsHeaders(request: Request, response: Response): Response {
  const url = new URL(request.url);
  const host = url.hostname;
  const isCanonical = host === canonicalSite.hostname;
  const isApi = url.pathname === "/api" || url.pathname.startsWith("/api/");

  if (isCanonical && !isApi) return response;

  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const redirect = canonicalRedirect(request);
    if (redirect) return redirect;

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      return applyRobotsHeaders(request, normalized);
    } catch (error) {
      console.error(error);
      return applyRobotsHeaders(
        request,
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
      );
    }
  },
};
