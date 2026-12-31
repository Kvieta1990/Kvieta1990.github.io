# LLM search

A private search page at <https://search.iris-2020.us>, next to the public Meilisearch page (`search.html`).
Kimi reads the list of all posts, searches the site with its web search, opens posts when it needs to, and
returns the relevant ones with a short reason for each.

| Part | Where |
|---|---|
| Page | `llm_search.html`. The Worker serves it at the private address; the public copy only forwards there |
| List of all posts | `llm_search_posts.json`, the same posts as `/all_posts/`, rebuilt with the site |
| Worker | this folder. It checks the login, holds the key and asks Kimi |
| Deployment | `.github/workflows/deploy-llm-search.yml` |

The page cannot live on `iris2020.net`: GitHub Pages serves that site, and Cloudflare Access only protects
domains that run through Cloudflare, such as `iris-2020.us`.

## What is the full procedure for the setup?

You only do this once. Follow the steps in order, so that the address is protected before the search goes online.
Menu names in Cloudflare may differ slightly.

### Step 1. Get a Kimi key

1. Open <https://platform.kimi.ai/console/api-keys> and log in. Use this site, `platform.kimi.ai`: keys from Kimi's
   other regional sites do not work here.
2. Create a key and copy it. It is shown only once, so keep it somewhere safe until step 4.
3. Add some credit, at least $1. The search does not work without it.

### Step 2. Turn on login by email code

1. Log in to <https://dash.cloudflare.com> with the account that has `iris-2020.us`.
2. Open **Zero Trust**. The first time, Cloudflare asks you to choose a team name.
3. Write down your team name. Your team domain is `https://YOUR-TEAM.cloudflareaccess.com`, with your own team name
   in place of `YOUR-TEAM`.
4. Open **Integrations > Identity providers**. If **One-time PIN** is not in the list, add it.

### Step 3. Protect the address

1. In **Zero Trust**, open **Access controls > Applications**.
2. Select **Create new application**, then **Self-hosted and private**.
3. Add a public hostname:
   - Subdomain: `search`
   - Domain: `iris-2020.us`
   - Path: leave it empty
4. Add a policy:
   - Action: **Allow**
   - Include: **Emails**, then your email address

   Access refuses everyone who does not match a policy, so only you get in.
5. Under the login methods, leave only **One-time PIN** selected.
6. Create the application.
7. Open the application again to edit it. Under **Additional settings**, copy the **Application Audience (AUD) Tag**.

### Step 4. Add the GitHub secrets

1. Open the blog repository on GitHub.
2. Go to **Settings > Secrets and variables > Actions**.
3. Select **New repository secret** and add these three, one at a time:

   | Name | Value |
   |---|---|
   | `KIMI_API_KEY` | the key from step 1 |
   | `ACCESS_TEAM_DOMAIN` | the team domain from step 2, with `https://` and no slash at the end |
   | `ACCESS_AUD` | the AUD tag from step 3 |

4. Check that `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are in the list too. They were added for the structure
   search, and GitHub uses them to upload the code to Cloudflare. Leave them as they are.

Never write the key in a file of this repository, because the repository is public.

### Step 5. Publish the site

1. In the blog folder, publish as usual:

   ```powershell
   node .\_scripts\main.js
   ```

2. Wait a few minutes until <https://iris2020.net/llm_search_posts.json> shows the list of posts.

### Step 6. Deploy the search

1. On GitHub, open **Actions > Deploy LLM search**.
2. Select **Run workflow**, and confirm.
3. When it finishes, open the run and look for a "Skipped" warning. If a secret is missing, the run still shows as
   successful, and the warning names the missing secret. Add it and run the workflow again.

### Step 7. Try it

1. Open <https://search.iris-2020.us>.
2. Enter your email address, then the code that Cloudflare sends you.
3. Type keywords or a question, and press Enter.
4. Open the same address in a private window, and check that it asks for the login.

### If something goes wrong

| Problem | What to do |
|---|---|
| The deployment fails with a permission or authentication error | The Cloudflare token may not cover `iris-2020.us`. In Cloudflare, open **My Profile > API Tokens** and edit the token made for the structure search. **Zone Resources** must include `iris-2020.us`, and the permissions must include **Workers Routes: Edit**. Then run the workflow again |
| `iris-2020.us` is in a different Cloudflare account from the structure search | Do not replace the two Cloudflare secrets, because the structure search needs them. This deployment then needs its own token and account ID, under new secret names, and `deploy-llm-search.yml` has to use those names |
| The login code does not arrive | Check the spam folder, and check the email address in the policy. Cloudflare does not send a code to an address that is not allowed |
| The page refuses you after the login | Check `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD`, then run the workflow again |
| The page opens but a search fails | Check the key and the balance on <https://platform.kimi.ai>. After changing the key in GitHub, run the workflow again |

### After the setup

- **New posts** are picked up when you publish the site. So are changes to `llm_search.html`.
- **After changing a secret or anything in this folder**, run the workflow again (step 6). Publishing with
  `_scripts/main.js` does not start it, because those commits are marked `[ci skip]`.

## Settings

In `wrangler.toml`: `KIMI_MODEL` is the Kimi model, and `KIMI_EFFORT` is how hard it works on a search. A cheaper model,
such as `kimi-k3.2-flash`, or a lower effort costs less and answers sooner.

## Cost of a search

The page shows the tokens and the dollars of each search below the number of results. The Worker works out the dollars
from the tokens and web searches that Kimi reports, so treat them as a close estimate; <https://platform.kimi.ai>
has the actual bill, which may add tax. The prices are in `PRICES` and `WEB_SEARCH_PRICE` in `src/index.js`. Update them when Kimi changes
its prices, and add a line there when you switch to a model that is not listed.

## What is protected

GitHub and Cloudflare store the key encrypted, and it never reaches the browser. Access asks for the login before
anything is served, and the Worker checks the login again on every request. It refuses everything while
`ACCESS_TEAM_DOMAIN` or `ACCESS_AUD` is missing. The source of the page is public, as is this repository, but it
cannot search without the login.
