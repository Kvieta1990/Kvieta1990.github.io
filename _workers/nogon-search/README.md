# Nogon search proxy

A Cloudflare Worker used by `nogon_search.html`. Nogon only accepts browser searches from its own
address, so the page asks this Worker, which asks Nogon at `https://search.iris-home.day`.

It deploys through **Actions > Deploy Nogon search proxy**, using the repository secrets
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` that the structure search proxy already uses. Its
address goes in the `nogon-proxy:` line at the top of `nogon_search.html`.

- The Nogon server must be running and reachable for the page to work.
- New posts appear only after they are indexed in Nogon.
- The Worker holds no secret. It answers only the sites in `ALLOWED_ORIGINS`, returns only pages from
  `SITE`, and limits searches per visitor.

To run it locally, use `npx wrangler dev` here and set `nogon-proxy:` to `http://localhost:8787`.
