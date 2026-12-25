// Formula parsing, space group data and CIF writing for the structure search page.
window.StructureTools = (function () {
  "use strict";

  var ELEMENTS = ("H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr " +
    "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu " +
    "Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr").split(" ");
  var KNOWN = new Set(ELEMENTS.concat("D"));

  /* ---------- space groups ---------- */

  var RHOMBOHEDRAL = [146, 148, 155, 160, 161, 166, 167];
  function describeGroup(number) {
    var system = number < 3 ? "Triclinic" : number < 16 ? "Monoclinic" : number < 75 ? "Orthorhombic" :
      number < 143 ? "Tetragonal" : number < 168 ? "Trigonal" : number < 195 ? "Hexagonal" : "Cubic";
    var hexagonalFamily = system === "Trigonal" || system === "Hexagonal";
    return {
      system: system,
      family: hexagonalFamily ? "Hexagonal" : system,
      lattice: RHOMBOHEDRAL.includes(number) ? "Rhombohedral" : hexagonalFamily ? "Hexagonal" : system
    };
  }
  // "P 63/m m c", "P6_3/mmc" and "R -3 m :H" all reduce to one spelling.
  function plainSymbol(text) {
    return text.replace(/:.*$/, "").replace(/\(.*$/, "").replace(/\sS\s*$/, "").replace(/[\s_]/g, "").replace(/[\u2212\u2013]/g, "-").toLowerCase();
  }
  var groups = window.SPACE_GROUPS.map(function (row) {
    var group = describeGroup(row[0]);
    group.number = row[0];
    group.symbol = row[1];
    group.names = [row[1]].concat(row[2] ? row[2].split(" ") : []).map(plainSymbol);
    return group;
  });
  var byName = new Map();
  groups.forEach(function (group) { byName.set(group.names[0], group); });
  groups.forEach(function (group) {
    group.names.forEach(function (name) { if (!byName.has(name)) byName.set(name, group); });
  });
  // Five symbols were renamed in 1992; both spellings are in use.
  [["Abm2", "Aem2", 39], ["Aba2", "Aea2", 41], ["Cmca", "Cmce", 64], ["Cmma", "Cmme", 67], ["Ccca", "Ccce", 68]].forEach(function (row) {
    row.slice(0, 2).map(plainSymbol).forEach(function (name) {
      if (!groups[row[2] - 1].names.includes(name)) groups[row[2] - 1].names.push(name);
      byName.set(name, groups[row[2] - 1]);
    });
  });
  function findGroup(text) {
    if (/^\s*\d+\s*$/.test(text)) return groups[Number(text) - 1] || null;
    var name = plainSymbol(text);
    // Older cubic symbols leave out the bar: Fm3m, Pa3, Ia3d.
    return byName.get(name) || byName.get(name.replace(/^([pfi][mnadc])3/, "$1-3")) || null;
  }

  /* ---------- formulas ---------- */

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function hill(counts) {
    var keys = Object.keys(counts).sort();
    if (counts.C) keys = ["C"].concat(counts.H ? ["H"] : [], keys.filter(function (k) { return k !== "C" && k !== "H"; }));
    return keys.map(function (k) { return k + (counts[k] === 1 ? "" : Number(counts[k].toFixed(4))); });
  }
  // Usual written order: from the least to the most electronegative element
  // (TiO2, not O2Ti). Organic compounds keep the Hill order.
  var WRITTEN = ("Cs Rb K Ba Fr Ra Na Sr Li Ca La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Y Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr " +
    "Mg Hf Zr Sc Ta Mn Ti Nb Be Al Tl Zn V Cr Cd In Ga Fe Co Cu Si Re Tc Ni Ag Sn Hg Po Ge Bi B Sb Te Mo As P H D Pb At " +
    "Ru Os Ir Pd Rh Pt W Au C Se S I Br N Cl O F He Ne Ar Kr Xe Rn").split(" ");
  function written(counts) {
    var parts = hill(counts);
    if (counts.C && counts.H) return parts;
    var place = function (part) { return WRITTEN.indexOf(part.match(/^[A-Z][a-z]?/)[0]); };
    return parts.sort(function (a, b) { return place(a) - place(b); });
  }
  // Smallest whole numbers in the same ratio, or null when there are none up to 100x.
  function reduceCounts(counts) {
    var keys = Object.keys(counts);
    for (var scale = 1; scale <= 100; scale++) {
      var scaled = keys.map(function (k) { return counts[k] * scale; });
      if (scaled.some(function (n) { return Math.abs(n - Math.round(n)) > 1e-6 * scale; })) continue;
      scaled = scaled.map(Math.round);
      var divisor = scaled.reduce(gcd);
      return Object.fromEntries(keys.map(function (k, i) { return [k, scaled[i] / divisor]; }));
    }
    return null;
  }
  // Accepts "TiO2", "Ti O2", "Ti1O2", "Ca(OH)2", "La0.7 Sr0.3 MnO3" and systems such as "Co-Sn-S".
  function parseComposition(input) {
    var text = input.trim().replace(/[\u2080-\u2089]/g, function (c) { return c.charCodeAt(0) - 0x2080; })
      .replace(/[\u2010-\u2015\u2212]/g, "-").replace(/[[{]/g, "(").replace(/[\]}]/g, ")");
    if (!text) return null;
    var fail = function (message) { throw new Error(message); };
    var known = function (symbol) {
      if (!KNOWN.has(symbol)) fail("“" + symbol + "” is not an element. Use capitals as in TiO2 or Mn3Sn.");
      return symbol;
    };
    if (/-/.test(text)) {
      var parts = text.split("-").map(function (s) { return s.trim(); });
      if (!parts.every(function (s) { return /^[A-Z][a-z]?$/.test(s); }))
        fail("Write a chemical system as elements joined by hyphens, such as Co-Sn-S.");
      return { type: "system", elements: Array.from(new Set(parts.map(known))).sort() };
    }
    var tokens = text.match(/[A-Z][a-z]?|\d*\.?\d+|[()]|\S/g);
    var stack = [{}];
    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i], group;
      if (token === "(") { stack.push({}); continue; }
      if (token === ")") {
        if (stack.length < 2) fail("The parentheses do not match.");
        group = stack.pop();
      } else if (/^[A-Z]/.test(token)) {
        group = {}; group[known(token)] = 1;
      } else fail("Could not read “" + token + "”. Use a composition such as TiO2, Ti O2 or Mn3Sn.");
      var amount = 1;
      if (/^[\d.]/.test(tokens[i + 1] || "")) amount = Number(tokens[++i]);
      if (!(amount > 0)) fail("Amounts must be greater than zero.");
      var top = stack[stack.length - 1];
      Object.keys(group).forEach(function (k) { top[k] = (top[k] || 0) + group[k] * amount; });
    }
    if (stack.length > 1) fail("The parentheses do not match.");
    return { type: "formula", counts: stack[0], reduced: reduceCounts(stack[0]), elements: Object.keys(stack[0]).sort() };
  }
  // COD writes formulas as "- O2 Ti -".
  function parseCodFormula(text) {
    var counts = {};
    (text || "").replace(/([A-Z][a-z]?)([\d.]*)/g, function (_, symbol, amount) {
      counts[symbol] = (counts[symbol] || 0) + (amount ? Number(amount) : 1);
    });
    return counts;
  }
  function sameRatio(a, b) {
    var keys = Object.keys(a);
    if (!keys.length || keys.length !== Object.keys(b).length) return false;
    var sum = function (counts) { return Object.values(counts).reduce(function (x, y) { return x + y; }, 0); };
    var ta = sum(a), tb = sum(b);
    return keys.every(function (k) { return b[k] && Math.abs(a[k] / ta - b[k] / tb) < 1e-3; });
  }

  /* ---------- symmetry and CIF ---------- */

  var moyo = null;
  function loadSymmetry(base) {
    if (!moyo) {
      moyo = import(base + "moyo_wasm.js").then(function (module) {
        return module.default({ module_or_path: base + "moyo_wasm_bg.wasm" }).then(function () { return module; });
      });
      moyo.catch(function () { moyo = null; });
    }
    return moyo;
  }

  var dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  function cellParameters(m) {
    var lengths = m.map(function (v) { return Math.sqrt(dot(v, v)); });
    var angle = function (i, j) {
      return Math.acos(Math.max(-1, Math.min(1, dot(m[i], m[j]) / lengths[i] / lengths[j]))) * 180 / Math.PI;
    };
    var volume = Math.abs(m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
      m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]));
    return { a: lengths[0], b: lengths[1], c: lengths[2], alpha: angle(1, 2), beta: angle(0, 2), gamma: angle(0, 1), volume: volume };
  }
  var rows = function (flat) { return [flat.slice(0, 3), flat.slice(3, 6), flat.slice(6, 9)]; };
  var wrap = function (x) { x -= Math.floor(x); return x > 0.999995 || x < 0.000005 ? 0 : x; };

  // Rotations are stored column by column.
  function applyOperation(op, p) {
    return [0, 1, 2].map(function (i) {
      return op.rotation[i] * p[0] + op.rotation[3 + i] * p[1] + op.rotation[6 + i] * p[2] + op.translation[i];
    });
  }
  function operationText(op) {
    return [0, 1, 2].map(function (i) {
      var text = "";
      ["x", "y", "z"].forEach(function (axis, j) {
        var n = Math.round(op.rotation[3 * j + i]);
        if (n) text += (n < 0 ? "-" : text ? "+" : "") + axis;
      });
      var twelfths = ((Math.round(op.translation[i] * 12) % 12) + 12) % 12;
      if (twelfths) { var d = gcd(twelfths, 12); text += "+" + twelfths / d + "/" + 12 / d; }
      return text;
    }).join(",");
  }
  // The listed operations must rebuild exactly the atoms of the cell.
  function rebuildsCell(operations, sites, cell, basis) {
    var made = 0;
    var near = function (p, q) {
      var d = [0, 1, 2].map(function (i) { var x = p[i] - q[i]; return x - Math.round(x); });
      var v = [0, 1, 2].map(function (i) { return d[0] * basis[0][i] + d[1] * basis[1][i] + d[2] * basis[2][i]; });
      return dot(v, v) < 0.0025;
    };
    var ok = sites.every(function (site) {
      var images = [];
      operations.forEach(function (op) {
        var p = applyOperation(op, site.position);
        if (!images.some(function (q) { return near(p, q); })) images.push(p);
      });
      made += images.length;
      return images.every(function (p) {
        return cell.positions.some(function (q, i) { return cell.numbers[i] === site.number && near(p, q); });
      });
    });
    return ok && made === cell.positions.length;
  }

  // Turns a Materials Project structure into a conventional cell with symmetry.
  // Falls back to the cell as delivered, in P1, when that cannot be done reliably.
  function describeStructure(structure, expected, module) {
    var sites = structure.sites.map(function (site) {
      return { species: site.species, position: site.abc };
    });
    var ordered = sites.every(function (s) {
      return s.species.length === 1 && s.species[0].occu === 1 && ELEMENTS.includes(plainElement(s.species[0].element));
    });
    var matrix = structure.lattice.matrix;
    if (module && ordered) {
      var numbers = sites.map(function (s) { return ELEMENTS.indexOf(plainElement(s.species[0].element)) + 1; });
      var input = JSON.stringify({ lattice: { basis: matrix.flat() }, positions: sites.map(function (s) { return s.position; }), numbers: numbers });
      // 0.1 is the tolerance used by the Materials Project.
      for (var symprec of [0.1, 0.01]) {
        try {
          var first = module.analyze_cell(input, symprec, "Standard");
          if (expected && first.number !== expected) continue;
          var cell = first.std_cell;
          var second = module.analyze_cell(JSON.stringify(cell), 1e-3, "Standard");
          var basis = rows(cell.lattice.basis);
          var unique = [];
          second.orbits.forEach(function (orbit, i) {
            if (orbit === i) unique.push({ number: cell.numbers[i], position: cell.positions[i],
              multiplicity: second.orbits.filter(function (o) { return o === i; }).length, wyckoff: second.wyckoffs[i] });
          });
          if (second.number !== first.number || !rebuildsCell(second.operations, unique, cell, basis)) continue;
          var hall = module.hall_symbol_entry(first.hall_number);
          return {
            cell: cellParameters(basis), symmetric: true, number: first.number,
            symbol: (first.number > 2 && first.number < 16 ? hall.hm_full : hall.hm_short).replace(/_/g, "") +
              (/^[HR12]$/.test(hall.setting) ? " :" + hall.setting : ""),
            operations: second.operations.map(operationText),
            sites: unique.map(function (s) {
              return { element: ELEMENTS[s.number - 1], occupancy: 1, position: s.position, multiplicity: s.multiplicity, wyckoff: s.wyckoff };
            }),
            contents: countAtoms(cell.numbers.map(function (n) { return [ELEMENTS[n - 1], 1]; }))
          };
        } catch (error) { /* try the next tolerance, then P1 */ }
      }
    }
    var flat = [];
    sites.forEach(function (s) {
      s.species.forEach(function (sp) { flat.push({ element: plainElement(sp.element), occupancy: sp.occu, position: s.position }); });
    });
    return { cell: cellParameters(matrix), symmetric: false, number: 1, symbol: "P 1", operations: ["x,y,z"], sites: flat,
      contents: countAtoms(flat.map(function (s) { return [s.element, s.occupancy]; })) };
  }
  function plainElement(text) { return text.replace(/[^A-Za-z].*$/, ""); }
  function countAtoms(pairs) {
    return pairs.reduce(function (counts, p) { counts[p[0]] = (counts[p[0]] || 0) + p[1]; return counts; }, {});
  }

  function writeCif(entry, crystal) {
    var reduced = reduceCounts(crystal.contents) || crystal.contents;
    var element = Object.keys(reduced)[0];
    var c = crystal.cell, seen = {};
    var number = function (x, digits) { return x.toFixed(digits); };
    var lines = [
      "# Materials Project entry " + entry.id + " (" + entry.link + ")",
      "# Calculated (DFT-relaxed) structure, licensed " + entry.license + ". Please cite the Materials Project.",
      crystal.symmetric ? "# Conventional cell and symmetry found with moyo from the Materials Project structure."
        : "# Cell as provided by the Materials Project, written in P1.",
      "data_" + entry.id,
      "_chemical_formula_sum '" + hill(reduced).join(" ") + "'",
      "_cell_formula_units_Z " + Number((crystal.contents[element] / reduced[element]).toFixed(4)),
      "_cell_length_a " + number(c.a, 5), "_cell_length_b " + number(c.b, 5), "_cell_length_c " + number(c.c, 5),
      "_cell_angle_alpha " + number(c.alpha, 4), "_cell_angle_beta " + number(c.beta, 4), "_cell_angle_gamma " + number(c.gamma, 4),
      "_cell_volume " + number(c.volume, 4),
      "_space_group_name_H-M_alt '" + crystal.symbol + "'",
      "_space_group_IT_number " + crystal.number,
      "loop_", "_space_group_symop_operation_xyz"
    ].concat(crystal.operations.map(function (op) { return "'" + op + "'"; }), [
      "loop_", "_atom_site_label", "_atom_site_type_symbol"
    ], crystal.symmetric ? ["_atom_site_symmetry_multiplicity", "_atom_site_Wyckoff_symbol"] : [], [
      "_atom_site_fract_x", "_atom_site_fract_y", "_atom_site_fract_z", "_atom_site_occupancy"
    ], crystal.sites.map(function (site) {
      seen[site.element] = (seen[site.element] || 0) + 1;
      return [site.element + seen[site.element], site.element]
        .concat(crystal.symmetric ? [site.multiplicity, site.wyckoff] : [],
          site.position.map(function (x) { return number(wrap(x), 6); }), [site.occupancy]).join(" ");
    }));
    return lines.join("\n") + "\n";
  }

  return {
    groups: groups, findGroup: findGroup, plainSymbol: plainSymbol, parseComposition: parseComposition,
    parseCodFormula: parseCodFormula, sameRatio: sameRatio, reduceCounts: reduceCounts, hill: hill, written: written,
    loadSymmetry: loadSymmetry, describeStructure: describeStructure, writeCif: writeCif
  };
})();
