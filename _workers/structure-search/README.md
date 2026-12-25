# Structure search proxy

A Cloudflare Worker used by `structures.html`. It keeps the Materials Project API key off the public
site and relays searches to the Materials Project and COD, which do not accept calls from other websites.

## Set it up once

1. Create a free Cloudflare account. Under **Workers & Pages**, open the Workers overview once so that
   you get a `workers.dev` subdomain, and copy your **Account ID**.
2. Create a Cloudflare API token (**My Profile > API Tokens**) from the **Edit Cloudflare Workers** template.
3. In this GitHub repository, open **Settings > Secrets and variables > Actions** and add three
   *repository secrets*:

   | Secret | Value |
   |---|---|
   | `MP_API_KEY` | your key from <https://next-gen.materialsproject.org/api> |
   | `CLOUDFLARE_API_TOKEN` | the token from step 2 |
   | `CLOUDFLARE_ACCOUNT_ID` | the account ID from step 1 |

4. Open **Actions > Deploy structure search proxy > Run workflow**. The log prints the address, such as
   `https://structure-search.YOUR-NAME.workers.dev`.
5. Put that address in `structures.html`, in the `structure-proxy:` line at the top, and push.

To change the key, update the `MP_API_KEY` secret and run the workflow again.

## Run it locally

Create `.dev.vars` in this folder (git ignores it) containing `MP_API_KEY=your-key`, then run
`npx wrangler dev`. Set `structure-proxy:` to `http://localhost:8787` while testing.

## What is protected

The key is stored encrypted by GitHub and Cloudflare and is never sent to the browser. The proxy answers
only the few searches the page needs, only for the sites in `ALLOWED_ORIGINS`, and limits requests per
visitor. A script can fake its origin, so a stranger could still run searches through the proxy within
those limits, but cannot read the key.
