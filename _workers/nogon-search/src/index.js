// Proxy for the Nogon search page (nogon_search.html).
//
// Nogon refuses browser searches that come from any other website, so the page
// cannot call it directly. This Worker relays the search, keeps the results to
// our own site and returns only the fields the page shows.
//
//   GET /search?q=neutron

const MAX_RESULTS = 500;

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

// Nogon matches whole words only. In a plain query, let the last word also match
// as a prefix, so results appear while it is still being typed.
function buildQuery(text, site) {
  let query = text;
  if (!/["():|*?]/.test(text)) {
    query = text.replace(/(^|\s)([\p{L}\p{N}]{2,})$/u, (match, space, word) =>
      /^(AND|OR|NOT)$/.test(word) ? match : `${space}(${word}|${word}*)`);
  }
  // Without the brackets, the site filter would apply to the last alternative only.
  if (/\||\bOR\b/.test(text)) query = `(${query})`;
  return `${query} site:${site}`;
}

async function search(params, env) {
  const text = (params.get("q") || "").trim();
  if (!text) throw new HttpError(400, "Type something to search for.");
  if (text.length > 300) throw new HttpError(400, "That search is too long.");

  const url = new URL("/search", env.NOGON_URL);
  url.searchParams.set("format", "json");
  url.searchParams.set("query", JSON.stringify({
    text: buildQuery(text, env.SITE), highlight: "HTML", limit: MAX_RESULTS,
  }));
  let response;
  try {
    response = await fetch(url, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(15000) });
  } catch {
    throw new HttpError(502, "The search server is not responding.");
  }
  if (response.status === 400) {
    await response.body?.cancel();
    throw new HttpError(400, "That search is incomplete. Check the quotes, brackets and operators.");
  }
  if (!response.ok) {
    await response.body?.cancel();
    throw new HttpError(502, `The search server answered with an error (${response.status}).`);
  }
  let data;
  try {
    data = await response.json();
  } catch {
    throw new HttpError(502, "The search server sent an unexpected answer.");
  }
  return {
    total: data.total || 0,
    hits: (data.documents || []).map(doc => ({
      url: doc.url, title: doc.title, snippet: doc.text, date: (doc.metadata?.published || "").slice(0, 10),
    })),
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(item => item.trim()).includes(origin);
    const headers = {
      Vary: "Origin", "X-Content-Type-Options": "nosniff",
      "Content-Type": "application/json", "Cache-Control": "no-store",
    };
    const reply = (status, body) => new Response(JSON.stringify(body), { status, headers });
    if (!allowed) return reply(403, { error: "This site may not use the proxy." });
    headers["Access-Control-Allow-Origin"] = origin;
    if (request.method === "OPTIONS")
      return new Response(null, { status: 204, headers: { ...headers, "Access-Control-Allow-Methods": "GET" } });
    if (request.method !== "GET") return reply(405, { error: "Only GET is supported." });
    try {
      const { pathname, searchParams } = new URL(request.url);
      if (pathname !== "/search") throw new HttpError(404, "Not found.");
      if (env.SEARCH_LIMIT) {
        const { success } = await env.SEARCH_LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") || "unknown" });
        if (!success) throw new HttpError(429, "Too many searches. Wait a minute and try again.");
      }
      return reply(200, await search(searchParams, env));
    } catch (error) {
      if (error instanceof HttpError) return reply(error.status, { error: error.message });
      console.error(error);
      return reply(500, { error: "The proxy failed unexpectedly." });
    }
  },
};
