(function () {
  "use strict";

  var app = document.querySelector(".structure-search");
  var T = window.StructureTools;
  var BASE = new URL(".", document.currentScript.src).href;
  var PROXY = (app.dataset.proxy || "").replace(/\/+$/, "");
  var ROWS_PER_STEP = 100, MP_PAGE = 200, MP_MAX = 1000;
  var $ = function (id) { return document.getElementById(id); };

  function el(tag, attributes, children) {
    var node = document.createElement(tag);
    Object.entries(attributes || {}).forEach(function (pair) {
      if (pair[0] in node) node[pair[0]] = pair[1]; else node.setAttribute(pair[0], pair[1]);
    });
    node.append.apply(node, [].concat(children || []).filter(function (c) { return c !== null && c !== ""; }));
    return node;
  }
  // "TiO2" and "P6_3/mmc" with subscripts.
  function formulaNodes(parts) {
    return parts.flatMap(function (part) {
      var m = part.match(/^([A-Z][a-z]?)(.*)$/);
      return m[2] ? [m[1], el("sub", {}, m[2])] : [m[1]];
    });
  }
  function symbolNodes(symbol) {
    return symbol.split(/(_\d)/).filter(Boolean).map(function (s) { return s[0] === "_" ? el("sub", {}, s[1]) : s; });
  }

  /* ---------- symmetry filters ---------- */

  var KINDS = ["family", "system", "lattice"];
  var ORDER = ["Triclinic", "Monoclinic", "Orthorhombic", "Tetragonal", "Trigonal", "Rhombohedral", "Hexagonal", "Cubic"];
  var chosenGroup = null, activeOption = -1, options = [];

  KINDS.forEach(function (kind) {
    var names = ORDER.filter(function (name) { return T.groups.some(function (g) { return g[kind] === name; }); });
    $(kind).append(new Option("Any", ""));
    names.forEach(function (name) { $(kind).append(new Option(name, name)); });
    $(kind).addEventListener("change", updateFilters);
  });
  function groupsFor(except) {
    return T.groups.filter(function (group) {
      return KINDS.every(function (kind) { return kind === except || !$(kind).value || group[kind] === $(kind).value; });
    });
  }
  function updateFilters() {
    KINDS.forEach(function (kind) {
      var possible = new Set(groupsFor(kind).map(function (g) { return g[kind]; }));
      Array.from($(kind).options).forEach(function (option) { option.disabled = Boolean(option.value) && !possible.has(option.value); });
    });
    var count = groupsFor().length;
    $("group-count").textContent = count + (count === 1 ? " space group" : " space groups");
    if (chosenGroup && !groupsFor().includes(chosenGroup)) chooseGroup(null);
  }

  /* ---------- space group box ---------- */

  var box = $("space-group"), list = $("space-group-list");
  function groupLabel(group) { return group.symbol.replace(/_/g, "") + " (" + group.number + ")"; }
  function showError(id, message) {
    $(id + "-error").textContent = message || "";
    $(id + "-error").hidden = !message;
    $(id).setAttribute("aria-invalid", String(Boolean(message)));
  }
  function chooseGroup(group) {
    chosenGroup = group;
    box.value = group ? groupLabel(group) : "";
    $("space-group-clear").hidden = !group;
    showError("space-group", "");
    closeList();
  }
  function matchingGroups(text) {
    var allowed = groupsFor(), query = T.plainSymbol(text);
    if (!query) return allowed;
    if (/^\d+$/.test(query)) return allowed.filter(function (g) { return String(g.number).startsWith(query); });
    var exact = T.findGroup(text);
    var rank = function (g) {
      if (g === exact) return 0;
      if (g.names[0].startsWith(query)) return 1;
      if (g.names.some(function (n) { return n.startsWith(query); })) return 2;
      return g.names.some(function (n) { return n.includes(query); }) ? 3 : 4;
    };
    return allowed.map(function (g) { return [rank(g), g]; }).filter(function (p) { return p[0] < 4; })
      .sort(function (a, b) { return a[0] - b[0] || a[1].number - b[1].number; }).map(function (p) { return p[1]; });
  }
  function openList(text) {
    options = matchingGroups(text);
    list.replaceChildren.apply(list, options.length ? options.map(function (group, index) {
      var item = el("li", { role: "option", id: "sg-" + index }, [
        el("span", {}, String(group.number)), el("span", {}, symbolNodes(group.symbol)),
        el("small", {}, group.system)
      ]);
      item.addEventListener("pointerdown", function (event) { event.preventDefault(); });
      item.addEventListener("click", function () { chooseGroup(group); });
      return item;
    }) : [el("li", { className: "none" }, "No matching space group")]);
    list.hidden = false;
    box.setAttribute("aria-expanded", "true");
    setActive(options.length && text ? 0 : options.indexOf(chosenGroup));
  }
  function closeList() {
    list.hidden = true;
    activeOption = -1;
    box.setAttribute("aria-expanded", "false");
    box.removeAttribute("aria-activedescendant");
  }
  function setActive(index) {
    list.querySelector("[aria-selected=true]")?.removeAttribute("aria-selected");
    activeOption = index;
    var item = index >= 0 && $("sg-" + index);
    if (!item) return box.removeAttribute("aria-activedescendant");
    item.setAttribute("aria-selected", "true");
    box.setAttribute("aria-activedescendant", item.id);
    item.scrollIntoView({ block: "nearest" });
  }
  // Accepts what was typed when it names one group; returns false when it does not.
  function settleGroup() {
    if (chosenGroup || !box.value.trim()) { showError("space-group", ""); return true; }
    var group = T.findGroup(box.value);
    if (group && groupsFor().includes(group)) { chooseGroup(group); return true; }
    showError("space-group", group ? groupLabel(group) + " does not fit the filters below."
      : "“" + box.value.trim() + "” is not a space group symbol or number (1–230).");
    return false;
  }
  box.addEventListener("input", function () {
    chosenGroup = null;
    $("space-group-clear").hidden = !box.value;
    showError("space-group", "");
    openList(box.value);
  });
  box.addEventListener("click", function () { if (list.hidden) openList(""); });
  box.addEventListener("focus", function () { box.select(); });
  box.addEventListener("blur", function () { closeList(); settleGroup(); });
  box.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (list.hidden) return openList(chosenGroup ? "" : box.value);
      if (options.length) setActive((activeOption + (event.key === "ArrowDown" ? 1 : options.length + (activeOption < 0 ? 0 : -1))) % options.length);
    } else if (event.key === "Enter" && !list.hidden && options[activeOption]) {
      event.preventDefault();
      chooseGroup(options[activeOption]);
    } else if (event.key === "Escape" && !list.hidden) {
      event.preventDefault();
      closeList();
    }
  });
  $("space-group-toggle").addEventListener("pointerdown", function (event) {
    event.preventDefault();
    var open = !list.hidden;
    box.focus();
    if (open) closeList(); else openList("");
  });
  $("space-group-clear").addEventListener("click", function () { chooseGroup(null); box.focus(); });

  /* ---------- databases ---------- */

  var wait = function (ms, signal) {
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(resolve, ms);
      signal?.addEventListener("abort", function () { clearTimeout(timer); reject(signal.reason); }, { once: true });
    });
  };
  async function callProxy(path, signal) {
    var response;
    try {
      response = await fetch(PROXY + path, { signal: signal });
    } catch (error) {
      if (signal && signal.aborted) throw error;
      throw new Error("The search proxy could not be reached.");
    }
    if (response.ok) return response;
    var message = await response.json().then(function (body) { return body.error; }, function () { return ""; });
    var failure = new Error(message || "The search proxy answered with an error (" + response.status + ").");
    failure.status = response.status;
    throw failure;
  }

  async function searchMaterialsProject(query, signal) {
    var params = new URLSearchParams();
    if (query.composition) {
      if (query.composition.type === "system") params.set("chemsys", query.composition.elements.join("-"));
      else {
        var reduced = query.composition.reduced;
        if (!reduced || query.composition.elements.includes("D"))
          return { entries: [], note: "has only fully ordered compounds, so this composition was not searched" };
        params.set("formula", T.hill(reduced).join(""));
      }
    }
    if (query.groups.length < 230) params.set("spacegroups", query.groups.map(function (g) { return g.number; }).join(","));
    var symmetry = T.loadSymmetry(BASE).catch(function () { return null; });
    var documents = [], page;
    do {
      params.set("skip", documents.length);
      page = (await (await callProxy("/mp/search?" + params, signal)).json()).data;
      documents = documents.concat(page);
    } while (page.length === MP_PAGE && documents.length < MP_MAX);
    var module = await symmetry;
    var entries = documents.map(function (doc) {
      var number = doc.symmetry && doc.symmetry.number;
      var crystal = T.describeStructure(doc.structure, number, module);
      var license = doc.builder_meta && doc.builder_meta.license === "BY-NC" ? "CC BY-NC 4.0" : "CC BY 4.0";
      return {
        key: "mp:" + doc.material_id, source: "Materials Project", short: "MP", id: doc.material_id,
        link: "https://next-gen.materialsproject.org/materials/" + doc.material_id,
        formula: T.written(T.reduceCounts(crystal.contents) || crystal.contents),
        group: T.groups[number - 1] || null, groupText: doc.symmetry && doc.symmetry.symbol || "",
        cell: crystal.cell, crystal: crystal, license: license,
        details: [
          doc.theoretical ? "Predicted" : "Observed experimentally",
          doc.is_stable ? "stable" : typeof doc.energy_above_hull === "number" ? doc.energy_above_hull.toFixed(3) + " eV/atom above hull" : "",
          typeof doc.band_gap === "number" ? "band gap " + doc.band_gap.toFixed(2) + " eV" : "",
          typeof doc.density === "number" ? doc.density.toFixed(2) + " g/cm³" : "",
          license === "CC BY-NC 4.0" ? "BY-NC license" : ""
        ].filter(Boolean).join(" · ")
      };
    });
    return { entries: entries, note: page.length === MP_PAGE ? "first " + entries.length + " only; narrow the search to see the rest" : "" };
  }

  async function searchCod(query, signal) {
    var composition = query.composition;
    if (!composition) return { entries: [], note: "needs a composition, so it was not searched" };
    var paths;
    if (composition.elements.includes("C") && composition.elements.includes("H")) {
      // Hundreds of thousands of organic entries share these elements.
      if (composition.type === "system")
        return { entries: [], note: "has too many C–H compounds to list by elements; enter a formula instead" };
      paths = [composition.counts, composition.reduced].filter(Boolean).map(function (counts) {
        return "/cod/search?formula=" + encodeURIComponent(T.hill(counts).join(" "));
      });
    } else if (composition.elements.length > 8) {
      return { entries: [], note: "accepts at most 8 elements" };
    } else paths = ["/cod/search?elements=" + composition.elements.join(",")];
    var found = new Map();
    for (var path of new Set(paths))
      (await (await callProxy(path, signal)).json()).forEach(function (row) { found.set(row.file, row); });
    var number = function (text) { return text === null || text === "" ? NaN : Number(text); };
    var entries = Array.from(found.values()).map(function (row) {
      var counts = T.parseCodFormula(row.formula || row.calcformula);
      var conditions = [
        number(row.celltemp || row.diffrtemp) ? Math.round(number(row.celltemp || row.diffrtemp)) + " K" : "",
        number(row.cellpressure || row.diffrpressure) ? Number((number(row.cellpressure || row.diffrpressure) / 1e6).toPrecision(3)) + " GPa" : ""
      ];
      var authors = (row.authors || "").split(";")[0];
      return {
        key: "cod:" + row.file, source: "COD", short: "COD", id: row.file, link: "https://www.crystallography.net/cod/" + row.file + ".html",
        counts: counts, formula: T.written(counts), hasAtoms: /has coordinates/.test(row.flags || ""),
        group: T.groups[Number(row.sgNumber) - 1] || T.findGroup(row.sg || "") || null, groupText: row.sg || "",
        cell: { a: number(row.a), b: number(row.b), c: number(row.c), alpha: number(row.alpha), beta: number(row.beta), gamma: number(row.gamma), volume: number(row.vol) },
        details: [row.mineral || row.commonname || row.chemname].concat(conditions,
          [authors + (/;/.test(row.authors || "") ? " et al." : ""), row.journal, row.year]).filter(Boolean).join(" · "),
        title: row.title || ""
      };
    }).filter(function (entry) {
      return (composition.type === "system" || T.sameRatio(entry.counts, composition.counts)) &&
        (query.groups.length === 230 || query.groups.includes(entry.group));
    });
    var usable = entries.filter(function (entry) { return entry.hasAtoms; });
    var dropped = entries.length - usable.length;
    return { entries: usable, note: dropped ? dropped + " without atomic coordinates left out" : "" };
  }

  /* ---------- searching ---------- */

  var results = [], selected = new Set(), shown = ROWS_PER_STEP, sorting = null, lastPicked = null;
  var searching = null, downloading = null;

  function setStatus(name, text, isError) {
    var id = "status-" + name.replace(/\W/g, "");
    var item = $(id) || $("source-status").appendChild(el("li", { id: id }));
    item.className = isError ? "error" : "";
    item.replaceChildren(el("b", {}, name + ": "), text);
  }
  function showEmpty(text) {
    $("empty").hidden = !text;
    $("empty").firstElementChild.textContent = text;
    $("results").hidden = Boolean(text);
  }

  $("search-form").addEventListener("submit", async function (event) {
    event.preventDefault();
    closeList();
    var composition = null, message = "";
    try { composition = T.parseComposition($("composition").value); } catch (error) { message = error.message; }
    var groups = null;
    if (settleGroup()) groups = chosenGroup ? [chosenGroup] : groupsFor();
    if (!message && !composition && groups && groups.length === 230) message = "Enter a composition.";
    showError("composition", message);
    if (message) return $("composition").focus();
    if (!groups) return box.focus();

    var sources = [];
    if ($("use-mp").checked) sources.push(["Materials Project", searchMaterialsProject]);
    if ($("use-cod").checked) sources.push(["COD", searchCod]);
    searching?.abort();
    downloading?.abort();
    var control = searching = new AbortController();
    results = []; selected.clear(); shown = ROWS_PER_STEP; sorting = null; lastPicked = null;
    $("source-status").replaceChildren();
    $("download-status").textContent = "";
    if (!sources.length) return showEmpty("Choose at least one database.");
    if (!PROXY) return showEmpty("The search proxy is not set up yet. See _workers/structure-search/README.md in the site repository.");
    showEmpty("Searching…");
    var failures = 0;
    await Promise.all(sources.map(async function (source) {
      setStatus(source[0], "searching…");
      try {
        var answer = await source[1]({ composition: composition, groups: groups }, control.signal);
        if (control.signal.aborted) return;
        var count = answer.entries.length;
        setStatus(source[0], (count || !answer.note ? count + (count === 1 ? " structure" : " structures") + (answer.note ? " (" + answer.note + ")" : "") : answer.note));
        results = results.concat(answer.entries);
        if (results.length) { showEmpty(""); render(); }
      } catch (error) {
        if (control.signal.aborted) return;
        failures++;
        setStatus(source[0], error.message, true);
      }
    }));
    if (control.signal.aborted) return;
    if (!results.length) showEmpty(failures ? "The search could not be completed." : "No structures found. Check the composition or loosen the symmetry filters.");
    // On narrow screens the results are below the form.
    if (matchMedia("(max-width:900px)").matches) $("source-status").scrollIntoView({ block: "start", behavior: "smooth" });
  });
  $("search-form").addEventListener("reset", function () {
    setTimeout(function () { chooseGroup(null); showError("composition", ""); updateFilters(); $("composition").focus(); });
  });

  /* ---------- results table ---------- */

  var SORT = {
    source: function (e) { return e.short + e.id.replace(/\d+/, function (n) { return n.padStart(9, "0"); }); },
    formula: function (e) { return e.formula.join(""); },
    group: function (e) { return e.group ? e.group.number : 999; },
    a: function (e) { return e.cell.a || Infinity; },
    volume: function (e) { return e.cell.volume || Infinity; }
  };
  document.querySelectorAll("#results th[data-sort] button").forEach(function (button) {
    button.addEventListener("click", function () {
      var by = button.parentNode.dataset.sort;
      var direction = sorting && sorting.by === by ? -sorting.direction : 1;
      sorting = { by: by, direction: direction };
      lastPicked = null;
      render();
    });
  });
  function render() {
    if (sorting) {
      var value = SORT[sorting.by];
      results.sort(function (a, b) {
        var x = value(a), y = value(b);
        return x === y ? 0 : (x < y ? -1 : 1) * sorting.direction;
      });
    }
    document.querySelectorAll("#results th[data-sort]").forEach(function (th) {
      if (sorting && sorting.by === th.dataset.sort) th.setAttribute("aria-sort", sorting.direction > 0 ? "ascending" : "descending");
      else th.removeAttribute("aria-sort");
    });
    $("rows").replaceChildren.apply($("rows"), results.slice(0, shown).map(makeRow));
    $("more").hidden = results.length <= shown;
    $("more").textContent = "Show " + Math.min(ROWS_PER_STEP, results.length - shown) + " more of " + results.length;
    updateSelection();
  }
  function makeRow(entry, index) {
    var fixed = function (x, digits) { return Number.isFinite(x) ? x.toFixed(digits) : "–"; };
    var c = entry.cell;
    var pick = el("input", { type: "checkbox", "aria-label": "Select " + entry.source + " " + entry.id });
    pick.addEventListener("click", function (event) {
      var from = event.shiftKey && lastPicked !== null ? Math.min(lastPicked, index) : index;
      var to = event.shiftKey && lastPicked !== null ? Math.max(lastPicked, index) : index;
      results.slice(from, to + 1).forEach(function (e) { if (pick.checked) selected.add(e.key); else selected.delete(e.key); });
      lastPicked = index;
      updateSelection();
    });
    var download = el("button", { type: "button", className: "button", "aria-label": "Download CIF for " + entry.source + " " + entry.id }, "CIF");
    download.addEventListener("click", function () { downloadOne(entry, download); });
    var row = el("tr", {}, [
      el("td", { className: "pick" }, pick),
      el("td", {}, download),
      el("td", { className: "source" }, [el("small", {}, entry.source), el("a", { href: entry.link, target: "_blank", rel: "noopener" }, entry.id)]),
      el("td", { className: "formula" }, formulaNodes(entry.formula)),
      el("td", { className: "space-group" }, [
        el("span", {}, entry.group ? symbolNodes(entry.group.symbol) : entry.groupText || "Unknown"),
        entry.group && el("small", {}, "No. " + entry.group.number + " · " + entry.group.system),
        entry.group && entry.group.lattice !== entry.group.system ? el("small", {}, entry.group.lattice + " lattice") : null,
        entry.short === "COD" && entry.group && entry.groupText && T.plainSymbol(entry.groupText) !== entry.group.names[0]
          ? el("small", {}, "Given as " + entry.groupText) : null
      ]),
      el("td", { className: "cell" }, [
        [c.a, c.b, c.c].map(function (x) { return fixed(x, 3); }).join(", "),
        el("small", {}, [c.alpha, c.beta, c.gamma].map(function (x) { return Number.isFinite(x) ? String(Number(x.toFixed(2))) : "–"; }).join(", "))
      ]),
      el("td", { className: "num" }, fixed(c.volume, 2)),
      el("td", { className: "details", title: entry.title || "" }, entry.details)
    ]);
    row.entry = entry;
    return row;
  }
  function updateSelection() {
    Array.from($("rows").children).forEach(function (row) {
      var on = selected.has(row.entry.key);
      row.classList.toggle("selected", on);
      row.querySelector("input").checked = on;
    });
    $("selected-count").textContent = selected.size;
    $("result-count").textContent = results.length;
    $("pick-all").checked = results.length > 0 && selected.size === results.length;
    $("pick-all").indeterminate = selected.size > 0 && selected.size < results.length;
    $("download-zip").disabled = !selected.size || Boolean(downloading);
  }
  function selectWhere(test) {
    var next = results.filter(test).map(function (e) { return e.key; });
    selected = new Set(next);
    updateSelection();
  }
  $("select-all").addEventListener("click", function () { selectWhere(function () { return true; }); });
  $("select-none").addEventListener("click", function () { selectWhere(function () { return false; }); });
  $("select-invert").addEventListener("click", function () { selectWhere(function (e) { return !selected.has(e.key); }); });
  $("pick-all").addEventListener("change", function () { var on = $("pick-all").checked; selectWhere(function () { return on; }); });
  $("more").addEventListener("click", function () { shown += ROWS_PER_STEP; render(); });

  /* ---------- downloads ---------- */

  function fileName(entry) {
    return (entry.short === "COD" ? "COD-" : "") + entry.id + "_" + entry.formula.join("").slice(0, 60) + ".cif";
  }
  async function getCif(entry, signal) {
    if (entry.crystal) return T.writeCif(entry, entry.crystal);
    for (var attempt = 1; ; attempt++) {
      try {
        return entry.text = entry.text || await (await callProxy("/cod/cif/" + entry.id, signal)).text();
      } catch (error) {
        if (signal && signal.aborted || error.status !== 429 || attempt === 4) throw error;
        await wait(20000, signal);   // over the proxy's per-minute limit
      }
    }
  }
  function save(data, name, type) {
    var url = URL.createObjectURL(new Blob([data], { type: type }));
    el("a", { href: url, download: name }).click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }
  async function downloadOne(entry, button) {
    button.disabled = true;
    $("download-status").textContent = "";
    try {
      save(await getCif(entry), fileName(entry), "chemical/x-cif");
    } catch (error) {
      $("download-status").textContent = "Could not download " + entry.id + ": " + error.message;
    }
    button.disabled = false;
  }
  $("cancel-zip").addEventListener("click", function () { downloading?.abort(); });
  $("download-zip").addEventListener("click", async function () {
    var queue = results.filter(function (e) { return selected.has(e.key); });
    var total = queue.length, done = 0, files = {}, failed = [];
    var control = downloading = new AbortController();
    $("cancel-zip").hidden = false;
    updateSelection();
    var report = function () { $("download-status").textContent = "Collecting files: " + done + " of " + total + "…"; };
    report();
    // COD refuses bursts of requests, so only two files are fetched at a time.
    await Promise.all([0, 1].map(async function () {
      while (queue.length && !control.signal.aborted) {
        var entry = queue.shift();
        try { files[fileName(entry)] = window.fflate.strToU8(await getCif(entry, control.signal)); }
        catch (error) { failed.push(entry.id); }
        done++;
        if (!control.signal.aborted) report();
      }
    }));
    downloading = null;
    $("cancel-zip").hidden = true;
    updateSelection();
    if (control.signal.aborted) {
      $("download-status").textContent = searching && !results.length ? "" : "Download cancelled.";
      return;
    }
    var count = Object.keys(files).length;
    if (count) save(window.fflate.zipSync(files, { level: 6 }), "structures.zip", "application/zip");
    $("download-status").textContent = count + (count === 1 ? " file" : " files") + " saved in structures.zip." +
      (failed.length ? " Not available: " + failed.join(", ") + "." : "");
  });

  updateFilters();
})();
