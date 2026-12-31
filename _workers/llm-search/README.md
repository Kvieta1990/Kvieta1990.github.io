# LLM search

A private search page at <https://search.iris-2020.us>, next to the public Meilisearch page (`search.html`).
Claude reads the list of all posts, searches the site with its web search tool, opens posts when it needs to, and
returns the relevant ones with a short reason for each.

| Part | Where |
|---|---|
| Page | `llm_search.html`. The Worker serves it at the private address; the public copy only forwards there |
| List of all posts | `llm_search_posts.json`, the same posts as `/all_posts/`, rebuilt with the site |
| Worker | this folder. It checks the login, holds the key and asks Claude |
| Deployment | `.github/workflows/deploy-llm-search.yml` |

The page cannot live on `iris2020.net`: GitHub Pages serves that site, and Cloudflare Access only protects
domains that run through Cloudflare, such as `iris-2020.us`.

## Set it up once

Protect the address first, then deploy.

1. **Login by email code.** In the Cloudflare dashboard, open **Zero Trust > Integrations > Identity providers**.
   If **One-time PIN** is not listed, add it.
2. **Protect the address.** Open **Zero Trust > Access controls > Applications**, select **Create new application**,
   then **Self-hosted and private**:
   - Add the public hostname `search` on the domain `iris-2020.us`, with no path.
   - Add a policy with the action **Allow** and the rule **Include > Emails > your email address**. Nobody else gets in,
     because Access refuses everyone who does not match a policy.
   - Under the login methods, leave only **One-time PIN** selected.
   - After creating it, edit the application and copy the **Application Audience (AUD) Tag** from **Additional settings**.
3. **Cloudflare token.** The deployment uses the same `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets as the
   structure search. The account must be the one that holds `iris-2020.us`, and the token's **Zone Resources** must
   include that domain with **Workers Routes: Edit**.
4. **GitHub secrets.** In **Settings > Secrets and variables > Actions**, add three *repository secrets*:

   | Secret | Value |
   |---|---|
   | `ANTHROPIC_API_KEY` | a key from <https://platform.claude.com/settings/keys> |
   | `ACCESS_TEAM_DOMAIN` | `https://YOUR-TEAM.cloudflareaccess.com`, with `https://` and no slash at the end |
   | `ACCESS_AUD` | the AUD tag from step 2 |

5. **Push the site**, so that the page and the list of posts are online.
6. **Deploy.** Open **Actions > Deploy LLM search > Run workflow**. Then open <https://search.iris-2020.us>.

Run the workflow again after changing a secret or anything in this folder. Commits marked `[ci skip]`, which
`_scripts/main.js` makes, do not start it. New posts and changes to `llm_search.html` need no deployment.

## Settings

In `wrangler.toml`: `ANTHROPIC_MODEL` is the Claude model, and `ANTHROPIC_EFFORT` is how hard it works on a search.
A cheaper model or a lower effort costs less and answers sooner. Setting a monthly spend limit in the Claude Console is
a good idea.

## What is protected

GitHub and Cloudflare store the key encrypted, and it never reaches the browser. Access asks for the login before
anything is served, and the Worker checks the login again on every request. It refuses everything while
`ACCESS_TEAM_DOMAIN` or `ACCESS_AUD` is missing. The source of the page is public, as is this repository, but it
cannot search without the login.
