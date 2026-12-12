// Cloudflare Worker: reads the "Clients and Projects" Notion database
// and returns it as JSON for the Command Center page.
//
// Secrets (set in Cloudflare, never in this repo):
//   NOTION_TOKEN  – Notion integration token (read access to the database)
//
// Database ID is not secret, so it lives here.
const DATABASE_ID = "43415b44a00a81298962c1205730f7e7";
const ALLOWED_ORIGIN = "https://manjur-design.github.io";

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Content-Type": "application/json",
  };
}

function simplify(page) {
  const p = page.properties;
  const text = (prop) => (prop?.rich_text || []).map((t) => t.plain_text).join("");
  return {
    name: (p.Name?.title || []).map((t) => t.plain_text).join(""),
    status: p.Status?.select?.name ?? null,
    nextStep: text(p["Next step"]),
    due: p.Due?.date?.start ?? null,
    notes: text(p.Notes),
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers });
    }
    if (request.method !== "GET") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers });
    }

    const res = await fetch(`https://api.notion.com/v1/databases/${DATABASE_ID}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.NOTION_TOKEN}`,
        "Notion-Version": "2022-06-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ page_size: 100 }),
    });

    if (!res.ok) {
      return new Response(JSON.stringify({ error: "Notion request failed" }), { status: 502, headers });
    }

    const data = await res.json();
    return new Response(JSON.stringify(data.results.map(simplify)), { headers });
  },
};
