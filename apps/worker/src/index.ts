export interface Env {
  DB?: D1Database;
  MEDIA?: R2Bucket;
  ASSETS?: Fetcher;
  APP_ENV?: string;
  PUBLIC_BASE_URL?: string;
}

const json = (data: unknown, status = 200): Response =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      return json({
        ok: true,
        application: "EVENTOS STUDIO MÁRIO",
        environment: env.APP_ENV ?? "unknown",
        services: {
          databaseBindingConfigured: Boolean(env.DB),
          mediaBindingConfigured: Boolean(env.MEDIA)
        },
        note: "Health check only; this does not verify remote persistence."
      });
    }

    if (url.pathname.startsWith("/api/")) {
      return json({ error: "NOT_FOUND", message: "Endpoint não encontrado." }, 404);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Frontend assets não configurados.", { status: 503 });
  }
};
