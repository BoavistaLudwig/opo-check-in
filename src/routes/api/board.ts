import { createFileRoute } from "@tanstack/react-router";
import { ingestBoard, tokenMatches } from "@/lib/ingest.server";

export const Route = createFileRoute("/api/board")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!tokenMatches(request.headers.get("authorization"))) {
          return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
        }
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ ok: false, error: "invalid json" }, { status: 400 });
        }
        const result = await ingestBoard(body);
        return Response.json(result);
      },
    },
  },
});
