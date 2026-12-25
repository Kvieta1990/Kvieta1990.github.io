// Proxy for the structure search page (structures.html).
//
// Browsers cannot call the Materials Project or COD directly from our site
// (neither allows cross-origin requests), and the Materials Project key must
// not reach the browser. The key is a Worker secret, MP_API_KEY; it is only
// ever sent to api.materialsproject.org.
//
//   GET /status                                    is the key configured?
//   GET /mp/search?formula=TiO2|chemsys=O-Ti[&spacegroups=136,141][&skip=0]
//   GET /cod/search?elements=Ti,O | ?formula=O2 Ti
//   GET /cod/cif/1530150

const MP_URL = "https://api.materialsproject.org/materials/summary/";
const COD_URL = "https://www.crystallography.net/cod/";
const MP_FIELDS = [
  "material_id", "formula_pretty", "symmetry", "structure", "volume", "density", "nsites",
  "energy_above_hull", "band_gap", "is_stable", "theoretical", "builder_meta",
].join(",");
const MP_PAGE = 200;

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

function check(value, pattern, name) {
  if (value.length > 1200 || !pattern.test(value)) throw new HttpError(400, `Invalid ${name}.`);
  return value;
}

async function fetchUpstream(url, init, name, tries) {
  for (let attempt = 1; ; attempt++) {
    let response;
    try {
      response = await fetch(url, { ...init, signal: AbortSignal.timeout(45000) });
    } catch {
      // COD drops connections when it is busy, so try again after a pause.
    }
    if (response && response.status < 500) return response;
    await response?.body?.cancel();
    if (attempt >= tries) throw new HttpError(502, `${name} is not responding. Try again in a moment.`);
    await new Promise(resolve => setTimeout(resolve, 700 * attempt));
  }
}

async function searchMaterialsProject(params, env) {
  if (!env.MP_API_KEY) throw new HttpError(503, "The Materials Project key is not set on the proxy.");
  const url = new URL(MP_URL);
  const formula = params.get("formula"), chemsys = params.get("chemsys"), groups = params.get("spacegroups");
  if (formula) url.searchParams.set("formula", check(formula, /^([A-Z][a-z]?\d*)+$/, "formula"));
  else if (chemsys) url.searchParams.set("chemsys", check(chemsys, /^[A-Z][a-z]?(-[A-Z][a-z]?)*$/, "chemical system"));
  else if (!groups) throw new HttpError(400, "Give a formula, a chemical system or a space group.");
  if (groups) url.searchParams.set("spacegroup_number", check(groups, /^\d{1,3}(,\d{1,3})*$/, "space group"));
  url.searchParams.set("_skip", check(params.get("skip") || "0", /^\d{1,4}$/, "skip"));
  url.searchParams.set("_limit", String(MP_PAGE));
  url.searchParams.set("_fields", MP_FIELDS);
  url.searchParams.set("license", "All");
  url.searchParams.set("id_format", "legacy");
  const response = await fetchUpstream(url, {
    headers: { "X-API-KEY": env.MP_API_KEY, Accept: "application/json", "User-Agent": "structure-search-proxy" },
  }, "The Materials Project", 2);
  if (response.ok) return { body: response.body, type: "application/json", age: 3600 };
  await response.body?.cancel();
  if (response.status === 401 || response.status === 403)
    throw new HttpError(502, "The Materials Project rejected the key stored on the proxy.");
  if (response.status === 429) throw new HttpError(429, "The Materials Project is limiting requests. Try again in a minute.");
  throw new HttpError(502, `The Materials Project answered with an error (${response.status}).`);
}

async function searchCod(params) {
  const url = new URL("result", COD_URL);
  const formula = params.get("formula"), elements = params.get("elements");
  if (formula) url.searchParams.set("formula", check(formula, /^[A-Z][a-z]?[\d.]*( [A-Z][a-z]?[\d.]*)*$/, "formula"));
  else if (elements) {
    const list = check(elements, /^[A-Z][a-z]?(,[A-Z][a-z]?){0,7}$/, "element list").split(",");
    list.forEach((element, index) => url.searchParams.set(`el${index + 1}`, element));
    url.searchParams.set("strictmin", list.length);
    url.searchParams.set("strictmax", list.length);
  } else throw new HttpError(400, "Give a formula or a list of elements.");
  url.searchParams.set("format", "json");
  const response = await fetchUpstream(url, {}, "COD", 3);
  if (!response.ok) throw new HttpError(502, `COD answered with an error (${response.status}).`);
  return { body: response.body, type: "application/json", age: 3600 };
}

async function getCodCif(id) {
  const response = await fetchUpstream(new URL(`${id}.cif`, COD_URL), {}, "COD", 3);
  if (!response.ok) throw new HttpError(response.status === 404 ? 404 : 502, `COD could not provide entry ${id}.`);
  return { body: response.body, type: "chemical/x-cif", age: 86400 };
}

async function route(request, env) {
  const { pathname, searchParams } = new URL(request.url);
  const limiter = pathname.startsWith("/cod/cif/") ? env.DOWNLOAD_LIMIT : env.SEARCH_LIMIT;
  if (limiter) {
    const { success } = await limiter.limit({ key: request.headers.get("CF-Connecting-IP") || "unknown" });
    if (!success) throw new HttpError(429, "Too many requests. Wait a minute and try again.");
  }
  if (pathname === "/status")
    return { body: JSON.stringify({ materialsProject: Boolean(env.MP_API_KEY) }), type: "application/json", age: 0 };
  if (pathname === "/mp/search") return searchMaterialsProject(searchParams, env);
  if (pathname === "/cod/search") return searchCod(searchParams);
  const cif = pathname.match(/^\/cod\/cif\/(\d{7})$/);
  if (cif) return getCodCif(cif[1]);
  throw new HttpError(404, "Not found.");
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(item => item.trim()).includes(origin);
    const headers = { Vary: "Origin", "X-Content-Type-Options": "nosniff" };
    const fail = (status, error) => new Response(JSON.stringify({ error }), {
      status, headers: { ...headers, "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
    if (!allowed) return fail(403, "This site may not use the proxy.");
    headers["Access-Control-Allow-Origin"] = origin;
    if (request.method === "OPTIONS")
      return new Response(null, { status: 204, headers: { ...headers, "Access-Control-Allow-Methods": "GET" } });
    if (request.method !== "GET") return fail(405, "Only GET is supported.");
    try {
      const { body, type, age } = await route(request, env);
      return new Response(body, {
        headers: { ...headers, "Content-Type": type, "Cache-Control": age ? `private, max-age=${age}` : "no-store" },
      });
    } catch (error) {
      if (error instanceof HttpError) return fail(error.status, error.message);
      console.error(error);
      return fail(500, "The proxy failed unexpectedly.");
    }
  },
};
