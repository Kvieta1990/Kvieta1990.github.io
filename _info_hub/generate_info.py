#!/usr/bin/env python3
"""Generate info.html (the Info Hub page of the Jekyll site) from pages.yaml.

The output is a Jekyll page using the site's `page` layout, so it gets the
site's navbar, header, footer and favicon. Styles live in
assets/css/info-hub.css.

Usage (from anywhere):
    python _info_hub/generate_info.py            # reads pages.yaml, writes info.html at repo root
    python _info_hub/generate_info.py --check    # validate pages.yaml only, write nothing
"""
import argparse
import html
import sys
from pathlib import Path

import yaml

BASE_DIR = Path(__file__).resolve().parent
REPO_ROOT = BASE_DIR.parent
CONFIG = BASE_DIR / "pages.yaml"
OUTPUT = REPO_ROOT / "info.html"

# Inline SVG icons (24x24, stroke-based) keyed by the `icon` field in pages.yaml.
ICONS = {
    "soccer": '<circle cx="12" cy="12" r="9"/><path d="M12 7l3.4 2.5-1.3 4h-4.2l-1.3-4zM12 3v4M18.9 8.1l-3.5 1.4M19.6 15.6l-2.5-2.1M14.9 20.4l-.8-2.9M9.1 20.4l.8-2.9M4.4 15.6l2.5-2.1M5.1 8.1l3.5 1.4"/>',
    "news": '<path d="M4 5h13v14H6a2 2 0 0 1-2-2z"/><path d="M17 8h3v9a2 2 0 0 1-2 2"/><path d="M7 9h7M7 13h7M7 17h4"/>',
    "weather": '<path d="M7 17a4 4 0 1 1 .6-7.97A5.5 5.5 0 0 1 18.3 10 3.5 3.5 0 0 1 17.5 17z"/>',
    "finance": '<path d="M3 20h18"/><path d="M5 20v-7M10 20V9M15 20v-11M20 20V5"/>',
    "docs": '<path d="M6 2h9l5 5v15H6z"/><path d="M15 2v5h5"/><path d="M9 12h8M9 16h8M9 8h3"/>',
    "tools": '<path d="M14.7 6.3a4.5 4.5 0 0 0-6 5.9L3 17.9V21h3.1l5.7-5.7a4.5 4.5 0 0 0 5.9-6l-3 3-2.1-2.1z"/>',
    "games": '<path d="M7.5 7h9a5 5 0 0 1 4.9 4l.9 4.6a2.6 2.6 0 0 1-4.5 2.2L15.5 15h-7l-2.3 2.8a2.6 2.6 0 0 1-4.5-2.2L2.6 11a5 5 0 0 1 4.9-4z"/><path d="M8 9.5v3M6.5 11h3M15 12h.01M17.5 10h.01"/>',
    "star": '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/>',
    "home": '<path d="M3 11l9-8 9 8"/><path d="M6 9.5V21h12V9.5"/>',
}
DEFAULT_ICON = "docs"


def esc(s):
    return html.escape(str(s), quote=True)


def yaml_str(s):
    """Quote a value for the Jekyll front matter."""
    return '"' + str(s).replace("\\", "\\\\").replace('"', '\\"') + '"'


def icon_svg(name):
    body = ICONS.get(name, ICONS[DEFAULT_ICON])
    return (
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
        'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" '
        'aria-hidden="true">' + body + "</svg>"
    )


# Up arrow for the "back to top" button beside each section title.
TOP_ICON = (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" '
    'aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'
)


def plural(n, word):
    if n == 1:
        return f"{n} {word}"
    if word.endswith("y"):
        return f"{n} {word[:-1]}ies"
    return f"{n} {word}s"


def is_external(url):
    return str(url).startswith(("http://", "https://"))


def validate(cfg):
    errors = []
    if not isinstance(cfg, dict):
        return ["pages.yaml must contain a mapping at the top level"]
    site = cfg.get("site", {})
    if not isinstance(site, dict):
        errors.append("'site' must be a mapping")
    cats = cfg.get("categories")
    if not isinstance(cats, list) or not cats:
        errors.append("'categories' must be a non-empty list")
        return errors
    seen_ids, seen_urls = set(), set()
    for i, cat in enumerate(cats):
        where = f"categories[{i}]"
        if not isinstance(cat, dict):
            errors.append(f"{where}: must be a mapping")
            continue
        cid = cat.get("id")
        name = cat.get("name")
        if not cid:
            errors.append(f"{where}: missing 'id'")
        elif cid in seen_ids:
            errors.append(f"{where}: duplicate id '{cid}'")
        else:
            seen_ids.add(cid)
        if not name:
            errors.append(f"{where}: missing 'name'")
        icon = cat.get("icon")
        if icon and icon not in ICONS:
            errors.append(f"{where}: unknown icon '{icon}' (choose from: {', '.join(ICONS)})")
        pages = cat.get("pages")
        if not isinstance(pages, list) or not pages:
            errors.append(f"{where} ('{cid}'): 'pages' must be a non-empty list")
            continue
        for j, page in enumerate(pages):
            pwhere = f"{where}.pages[{j}]"
            if not isinstance(page, dict):
                errors.append(f"{pwhere}: must be a mapping")
                continue
            if not page.get("title"):
                errors.append(f"{pwhere}: missing 'title'")
            url = page.get("url")
            if not url:
                errors.append(f"{pwhere}: missing 'url'")
            elif url in seen_urls:
                errors.append(f"{pwhere}: duplicate url '{url}'")
            else:
                seen_urls.add(url)
    return errors


def render(cfg):
    site = cfg.get("site", {})
    title = site.get("title", "Information Hub")
    tagline = site.get("tagline", "")
    cats = cfg["categories"]
    n_pages = sum(len(c["pages"]) for c in cats)

    # Category dropdown, shown in a toolbar above the sections (not in the header).
    items = "\n".join(
        f'        <a href="#{esc(c["id"])}">'
        f'<span class="ih-drop-icon">{icon_svg(c.get("icon", DEFAULT_ICON))}</span>'
        f'{esc(c["name"])}'
        f'<span class="ih-drop-count">({len(c["pages"])})</span></a>'
        for c in cats
    )
    toolbar = f"""  <div class="ih-toolbar">
    <p class="ih-summary">{plural(n_pages, "page")} in {plural(len(cats), "category")}</p>
    <details class="ih-dropdown">
      <summary class="ih-dropbtn">Jump to category <span aria-hidden="true">&#9662;</span></summary>
      <div class="ih-dropmenu">
{items}
      </div>
    </details>
  </div>"""

    sections = []
    for cat in cats:
        cards = []
        for page in cat["pages"]:
            url = page["url"]
            target = ' target="_blank" rel="noopener"' if is_external(url) or page.get("new_tab") else ""
            desc = page.get("description", "")
            desc_html = f'\n          <p class="ih-card-desc">{esc(desc)}</p>' if desc else ""
            cards.append(
                f"""        <a class="ih-card" href="{esc(url)}"{target}>
          <span class="ih-card-title">{esc(page['title'])}</span>{desc_html}
          <span class="ih-card-arrow" aria-hidden="true">&rarr;</span>
        </a>"""
            )
        cards_html = "\n".join(cards)
        cat_desc = cat.get("description", "")
        cat_desc_html = f'\n    <p class="ih-section-desc">{esc(cat_desc)}</p>' if cat_desc else ""
        sections.append(
            f"""  <section class="ih-category" id="{esc(cat['id'])}">
    <h2 class="ih-section-head">
      <span class="ih-section-icon">{icon_svg(cat.get("icon", DEFAULT_ICON))}</span>
      {esc(cat['name'])}
      <span class="ih-count">({len(cat['pages'])})</span>
      <a class="ih-top" href="#top" title="Back to top" aria-label="Back to top">{TOP_ICON}</a>
    </h2>{cat_desc_html}
    <div class="ih-grid">
{cards_html}
    </div>
  </section>"""
        )
    sections_html = "\n\n".join(sections)

    subtitle_line = f"subtitle: {yaml_str(tagline)}\n" if tagline else ""

    # {% raw %} keeps Liquid from interpreting anything in the YAML-provided text.
    return f"""---
# GENERATED by _info_hub/generate_info.py from _info_hub/pages.yaml -- do not edit by hand.
layout: page
title: {yaml_str(title)}
{subtitle_line}permalink: /info.html
comments: false
css:
  - "/assets/css/info-hub.css"
---
{{% raw %}}
<div id="info-hub">
{toolbar}

{sections_html}
</div>

<script>
(function () {{
  // Back-to-top buttons: scroll smoothly and leave the URL alone.
  // Without JS, the plain #top link still jumps to the top.
  document.querySelectorAll('#info-hub .ih-top').forEach(function (btn) {{
    btn.addEventListener('click', function (e) {{
      e.preventDefault();
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({{ top: 0, behavior: calm ? 'auto' : 'smooth' }});
    }});
  }});

  var dd = document.querySelector('#info-hub .ih-dropdown');
  if (!dd) return;
  // Close the dropdown after picking a category or clicking elsewhere.
  dd.addEventListener('click', function (e) {{
    if (e.target.closest('.ih-dropmenu a')) dd.removeAttribute('open');
  }});
  document.addEventListener('click', function (e) {{
    if (!dd.contains(e.target)) dd.removeAttribute('open');
  }});
  document.addEventListener('keydown', function (e) {{
    if (e.key === 'Escape') dd.removeAttribute('open');
  }});
}})();
</script>
{{% endraw %}}
"""


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--check", action="store_true", help="validate config only")
    args = ap.parse_args()

    if not CONFIG.exists():
        sys.exit(f"error: {CONFIG} not found")
    try:
        cfg = yaml.safe_load(CONFIG.read_text(encoding="utf-8"))
    except yaml.YAMLError as e:
        sys.exit(f"error: invalid YAML in {CONFIG}:\n{e}")

    errors = validate(cfg)
    if errors:
        for e in errors:
            print(f"error: {e}", file=sys.stderr)
        sys.exit(1)

    if args.check:
        print("pages.yaml is valid")
        return

    OUTPUT.write_text(render(cfg), encoding="utf-8", newline="\n")
    print(f"wrote {OUTPUT}")


if __name__ == "__main__":
    main()
