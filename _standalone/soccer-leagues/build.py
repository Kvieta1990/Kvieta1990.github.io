"""Build the standalone soccer pages from the Jekyll sources.

    python build.py

Writes table.html (league tables) and fixtures.html (upcoming matches) next to
this script, from the page sources in src/ (moved out of the Jekyll site). Each is one self-contained file: page CSS, page script and
src/soccer-pitch.js are all inlined.
"""
from pathlib import Path

HERE = Path(__file__).resolve().parent

PAGES = [
    {
        "src": "src/soccer_leagues.html", "out": "table.html", "nav": "table",
        "title": "Soccer Leagues Table", "kicker": "Europe&rsquo;s top flights",
        "subtitle": "Premier League, La Liga and Bundesliga, live from ESPN",
        "wrap": "pl", "links": [("lg-eng.1", "Premier League"), ("lg-esp.1", "La Liga"), ("lg-ger.1", "Bundesliga")],
    },
    {
        "src": "src/soccer_fixtures.html", "out": "fixtures.html", "nav": "fixtures",
        "title": "Upcoming Soccer Matches", "kicker": "Next up",
        "subtitle": "Premier League, La Liga, Bundesliga and internationals, live from ESPN",
        "wrap": "fx", "links": [("fx-eng", "Premier League"), ("fx-esp", "La Liga"),
                                ("fx-ger", "Bundesliga"), ("fx-int", "Internationals")],
    },
]

BALL = ("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='#1f7a45'/>"
        "<circle cx='32' cy='32' r='21' fill='#fff' stroke='#0f2d1c' stroke-width='3'/>"
        "<g stroke='#0f2d1c' stroke-width='2.5' stroke-linecap='round'><path d='M32 22V11M41.5 28.9l10-3.4M37.9 40.1l6.2 8.6M26.1 40.1l-6.2 8.6M22.5 28.9l-10-3.4'/></g>"
        "<path d='M32 22l9.5 6.9-3.6 11.2H26.1l-3.6-11.2z' fill='#0f2d1c'/></svg>")
FAVICON = "data:image/svg+xml," + BALL.replace("#", "%23").replace("<", "%3C").replace(">", "%3E")
LOGO = BALL.replace("<svg ", '<svg aria-hidden="true" ', 1)

SHELL_CSS = """*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; }
body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  font-size: 16px; line-height: 1.5; color: #17232f; background: #fff; }
a { color: #0085a1; }
.navbar-custom { position: sticky; top: 0; z-index: 10; height: 56px; display: flex; align-items: center; gap: 1rem;
  padding: 0 1.25rem; color: #fff; background: rgba(12,38,24,.94);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  box-shadow: 0 1px 0 rgba(255,255,255,.08), 0 2px 14px rgba(0,0,0,.2); }
.brand { display: flex; align-items: center; gap: .65rem; color: #fff; text-decoration: none; font-weight: 700; letter-spacing: .01em; white-space: nowrap; }
.brand svg { width: 30px; height: 30px; flex: none; }
.nav-links { display: flex; gap: .25rem; margin-left: auto; }
.nav-links a { color: #d1fae5; text-decoration: none; font-size: .88rem; font-weight: 600; padding: .3rem .8rem; border-radius: 999px; }
.nav-links a:hover { background: rgba(255,255,255,.1); color: #fff; }
.nav-links a[aria-current="page"] { background: rgba(255,255,255,.16); color: #fff; }
.live { display: flex; align-items: center; gap: .45rem; font-size: .8rem; color: #bbf7d0; white-space: nowrap; }
.live::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: #4ade80; animation: live-pulse 2s infinite; }
@keyframes live-pulse { 0% { box-shadow: 0 0 0 0 rgba(74,222,128,.6); } 70%, 100% { box-shadow: 0 0 0 7px rgba(74,222,128,0); } }
.hero { position: relative; overflow: hidden; margin: 1.75rem 0 2rem; padding: 2.5rem 1.5rem 2rem; border-radius: 16px; color: #fff;
  background: radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.16), transparent 60%),
              repeating-linear-gradient(90deg, #2f7d45 0 48px, #358a4d 48px 96px);
  box-shadow: 0 12px 32px -14px rgba(15,60,30,.6); }
.hero-lines { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .22; pointer-events: none; }
.hero-inner { position: relative; text-align: center; }
.hero-kicker { font-size: .72rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: #dcfce7; }
.hero h1 { margin: .35rem 0 .45rem; font-size: clamp(1.8rem, 5vw, 2.6rem); line-height: 1.1; font-weight: 800; text-shadow: 0 2px 10px rgba(0,0,0,.25); }
.hero p { margin: 0; color: #ecfdf5; font-size: 1.02rem; }
.hero-leagues { display: flex; justify-content: center; flex-wrap: wrap; gap: .5rem; margin-top: 1.25rem; }
.hero-leagues a { color: #fff; text-decoration: none; font-size: .82rem; font-weight: 600; padding: .25rem .85rem; border-radius: 999px;
  background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.3); transition: background .15s; }
.hero-leagues a:hover { background: rgba(255,255,255,.26); }
.page_body { max-width: 760px; margin: 0 auto; padding: 0 15px 3rem; }
footer { text-align: center; color: #94a3b8; font-size: .8rem; padding: 1.5rem 0 2rem; }
@media (max-width: 720px) { .live { display: none; } }
@media (max-width: 520px) { .brand span { display: none; } .hero { padding: 2rem 1rem 1.6rem; } }
@media (prefers-reduced-motion: reduce) { .live::before { animation: none; } }
"""

HERO_LINES = """<svg class="hero-lines" viewBox="0 0 760 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g fill="none" stroke="#fff" stroke-width="2.5">
      <rect x="14" y="14" width="732" height="232" rx="2"/>
      <line x1="380" y1="14" x2="380" y2="246"/>
      <circle cx="380" cy="130" r="58"/>
      <rect x="14" y="62" width="92" height="136"/><rect x="14" y="98" width="34" height="64"/>
      <rect x="654" y="62" width="92" height="136"/><rect x="712" y="98" width="34" height="64"/>
      <path d="M106 96a44 44 0 0 1 0 68M654 96a44 44 0 0 0 0 68"/>
    </g>
    <circle cx="380" cy="130" r="4" fill="#fff"/>
  </svg>"""

NAV = [("table", "table.html", "Table"), ("fixtures", "fixtures.html", "Fixtures")]


def build(P, pitch):
    body = (HERE / P["src"]).read_text(encoding="utf-8").split("---", 2)[2].strip()
    cut = body.index("</style>") + len("</style>")
    page_style, page_html = body[:cut], body[cut:].strip()
    w = P["wrap"]
    hide_jump = f"#{w}-wrap #{w}-jump {{ display: none; }}\n#{w}-wrap .{w}-top {{ justify-content: flex-end; }}\n"
    nav = "".join(f'<a href="{href}"' + (' aria-current="page"' if key == P["nav"] else "") + f">{label}</a>"
                  for key, href, label in NAV)
    pills = "".join(f'<a href="#{i}">{name}</a>' for i, name in P["links"])
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>{P["title"]}</title>
<link rel="icon" type="image/svg+xml" href="{FAVICON}">
<meta name="theme-color" content="#0c2618">
<style>
{SHELL_CSS}{hide_jump}</style>
{page_style}
</head>
<body>
<header class="navbar-custom">
  <a class="brand" href="{NAV[0][1] if P["nav"] == "table" else NAV[1][1]}">{LOGO}<span>{P["title"]}</span></a>
  <nav class="nav-links" aria-label="Pages">{nav}</nav>
  <span class="live">Live from ESPN</span>
</header>
<main class="page_body" role="main">
<section class="hero">
  {HERO_LINES}
  <div class="hero-inner">
    <div class="hero-kicker">{P["kicker"]}</div>
    <h1>{P["title"]}</h1>
    <p>{P["subtitle"]}</p>
    <nav class="hero-leagues" aria-label="Jump to competition">{pills}</nav>
  </div>
</section>
{page_html}
</main>
<footer>Private page</footer>
<script>
{pitch}
</script>
</body>
</html>
"""


def main():
    pitch = (HERE / "src/soccer-pitch.js").read_text(encoding="utf-8")
    assert "</script" not in pitch
    for P in PAGES:
        out = HERE / P["out"]
        out.write_text(build(P, pitch), encoding="utf-8", newline="\n")
        print("wrote", out)


if __name__ == "__main__":
    main()
