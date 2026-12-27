(() => {
  "use strict";

  const byId = id => document.getElementById(id);
  const viewer = byId("cif-app");
  const picker = byId("gallery-picker");
  const root = picker.dataset.root;
  const type = byId("gallery-type");
  const material = byId("gallery-material");
  const rows = byId("gallery-rows");
  const jump = byId("gallery-jump");
  const status = byId("gallery-status");
  const catalog = new Map();
  const search = byId("gallery-search");
  const input = search.querySelector("input");
  let pending;

  const formula = text => text.replace(/[0-9]/g, digit => "₀₁₂₃₄₅₆₇₈₉"[digit]);
  const fileUrl = entry => root + encodeURIComponent(type.value) + "/" + encodeURIComponent(entry.cif);

  function notify(message) {
    status.textContent = message;
    status.hidden = !message;
  }

  function setSelected(index) {
    material.value = String(index);
    for (const [i, row] of Array.from(rows.children).entries()) {
      row.querySelector("button").setAttribute("aria-pressed", String(i === index));
    }
  }

  function showCharacteristics(family) {
    const list = byId("gallery-characteristics");
    list.replaceChildren();
    for (const [label, text] of Object.entries(family.characteristics || {})) {
      const term = document.createElement("dt");
      const detail = document.createElement("dd");
      term.textContent = label;
      detail.textContent = text;
      list.append(term, detail);
    }
    const summary = byId("gallery-description");
    summary.textContent = family.description || "";
    summary.hidden = !family.description;
    list.hidden = !list.childElementCount;
    const introduction = byId("gallery-introduction");
    const link = introduction.querySelector("a");
    const ref = family.introduction;
    introduction.hidden = !(ref?.title && ref.source && /^https?:\/\/\S+$/i.test(ref.url));
    if (introduction.hidden) {
      link.removeAttribute("href");
      link.textContent = "";
    } else {
      link.href = ref.url;
      link.textContent = ref.title + " · " + ref.source;
    }
    byId("gallery-details").hidden = byId("gallery-features").hidden =
      summary.hidden && list.hidden && introduction.hidden;
  }

  function showTable(family) {
    byId("gallery-heading").textContent = family.name + " materials";
    byId("gallery-note").textContent = family.note || "";
    jump.hidden = byId("gallery-table").hidden = false;
    rows.replaceChildren();
    material.replaceChildren(new Option("Choose a material", "-1"));
    material.options[0].disabled = true;
    family.materials.forEach((entry, i) => {
      const label = formula(entry.formula);
      material.add(new Option(label + (entry.name ? " · " + entry.name : ""), i));
      const row = rows.insertRow();
      const view = document.createElement("button");
      view.type = "button";
      view.textContent = label;
      view.title = "View " + label;
      view.onclick = () => {
        load(i);
        picker.scrollIntoView({block: "start"});
        material.focus({preventScroll: true});
      };
      const info = row.insertCell();
      info.append(view);
      if (entry.name) info.append(document.createElement("br"), entry.name);
      row.insertCell().textContent = entry.lengths?.join(" × ") || "—";
      row.insertCell().textContent = entry.gap?.toFixed(3) ?? "—";
      const source = row.insertCell();
      if (entry.url) {
        const link = document.createElement("a");
        link.href = entry.url;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = entry.source || "Reference";
        source.append(link);
      } else {
        source.textContent = entry.source || "—";
      }
      const download = document.createElement("a");
      download.href = fileUrl(entry);
      download.download = entry.cif;
      download.textContent = "CIF ↓";
      download.setAttribute("aria-label", "Download " + label + " CIF");
      row.insertCell().append(download);
    });
    setSelected(-1);
  }

  function updateAddress(entry) {
    const url = new URL(location.href);
    if (url.hash === "#gallery-table" || url.hash === "#gallery-features") url.hash = "";
    if (entry) {
      url.searchParams.set("type", type.value);
      url.searchParams.set("cif", entry.cif);
    } else {
      url.searchParams.delete("type");
      url.searchParams.delete("cif");
    }
    history.replaceState(null, "", url);
  }

  async function load(index) {
    input.value = "";
    input.setCustomValidity("");
    pending?.abort();
    pending = new AbortController();
    const {signal} = pending;
    const entry = catalog.get(type.value).materials[index];
    setSelected(index);
    notify("");
    viewer.setAttribute("aria-busy", "true");
    try {
      const response = await fetch(fileUrl(entry), {signal});
      if (!response.ok) throw new Error("HTTP " + response.status);
      const text = await response.text();
      if (signal.aborted) return;
      if (!viewer.loadCif) throw new Error("3D viewer unavailable");
      viewer.loadCif(text, entry.cif);
      if (byId("message").classList.contains("error")) throw new Error(byId("message").textContent);
      updateAddress(entry);
    } catch (error) {
      if (signal.aborted) return;
      setSelected(-1);
      updateAddress(null);
      notify("Could not display " + entry.cif + " (" + error.message + "). Choose another material.");
    } finally {
      if (!signal.aborted) viewer.removeAttribute("aria-busy");
    }
  }

  function chooseType(cif) {
    const family = catalog.get(type.value);
    byId("gallery-group").textContent = family.group;
    showCharacteristics(family);
    showTable(family);
    const i = family.materials.findIndex(entry => entry.cif === (cif || family.representative));
    load(i < 0 ? 0 : i);
  }

  function prepareSearch() {
    const options = byId("gallery-options");
    const matches = new Map();
    const normalizeName = name => name.toLowerCase().replace(/[–−]/g, "-");
    for (const [id, family] of catalog) {
      matches.set(family.name, {id});
      for (const entry of family.materials) {
        matches.set([entry.formula, entry.name, family.name].filter(Boolean).join(" · "), {id, entry});
      }
    }
    for (const label of matches.keys()) options.append(new Option(label, label));
    function open(match) {
      type.value = match.id;
      chooseType(match.entry?.cif);
    }
    input.disabled = false;
    input.oninput = () => {
      input.setCustomValidity("");
      if (matches.has(input.value)) open(matches.get(input.value));
    };
    search.onsubmit = event => {
      event.preventDefault();
      const query = normalizeName(input.value.trim());
      if (!query) return;
      const exact = Array.from(catalog).find(([, family]) => normalizeName(family.name) === query);
      if (exact) return open({id: exact[0]});
      if (catalog.has(query)) return open({id: query});
      const found = Array.from(matches.values()).filter(({id, entry}) =>
        entry ? entry.formula.toLowerCase() === query : normalizeName(catalog.get(id).name).includes(query)
      );
      if (found.length === 1) open(found[0]);
      // A prototype and its parent series can list the same source structure.
      else if (found[0]?.entry?.url && found.every(match => match.entry?.url === found[0].entry.url)) {
        open(found.find(match => match.id === type.value) || found[0]);
      } else {
        input.setCustomValidity(found.length ? "Choose a specific structure from the suggestions." : "No matching formula or structure.");
        input.reportValidity();
      }
    };
  }

  async function init() {
    const response = await fetch(root + "catalog.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    const families = Object.entries(data).filter(([, item]) => item.materials?.length);
    families.sort(([, a], [, b]) => a.name.localeCompare(b.name, "en"));
    if (!families.length) throw new Error("No materials found");
    type.replaceChildren();
    let count = 0;
    for (const [id, family] of families) {
      catalog.set(id, family);
      type.add(new Option(family.name, id));
      count += family.materials.length;
    }
    byId("gallery-count").textContent = catalog.size + " types · " + count + " CIFs";
    prepareSearch();
    type.onchange = () => chooseType();
    material.onchange = () => load(Number(material.value));
    type.disabled = material.disabled = false;
    const example = byId("example");
    example.disabled = !catalog.has("rock-salt");
    example.onclick = () => {
      type.value = "rock-salt";
      chooseType("NaCl.cif");
    };
    for (const [id, step] of [["gallery-prev", -1], ["gallery-next", 1]]) {
      byId(id).disabled = false;
      byId(id).onclick = () => {
        type.selectedIndex = (type.selectedIndex + step + catalog.size) % catalog.size;
        chooseType();
      };
    }
    const params = new URLSearchParams(location.search);
    const requested = params.get("type");
    const initial = catalog.has(requested) ? requested : picker.dataset.default;
    if (catalog.has(initial)) type.value = initial;
    chooseType(params.get("cif"));
  }

  init().catch(error => {
    type.replaceChildren(new Option("Gallery unavailable"));
    notify("Could not open the catalog (" + error.message + ").");
  });
})();
