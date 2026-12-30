// Magnetic CIF uses the viewer's normalized keys (lower case, dots become
// underscores). Keep the full superspace transform with its 3D projection.
function readViewerMagnetism(block, structure, number, parseSymmetry) {
  const axes = ["x", "y", "z"];
  const dot = (a, b) => a.reduce((sum, x, i) => sum + x*b[i], 0);
  const multiply = (matrix, vector) => matrix.map(row => dot(row, vector));
  function rows(key) {
    const result = [];
    if (key in block.vals) result.push(block.vals);
    for (const loop of block.loops) {
      if (!loop.keys.includes(key)) continue;
      for (const row of loop.rows) {
        result.push(Object.fromEntries(loop.keys.map((name, i) => [name, row[i]])));
      }
    }
    return result;
  }
  function required(row, key) {
    const value = number(row[key]);
    if (!Number.isFinite(value)) throw Error("Missing or invalid magnetic CIF value for " + key + ".");
    return value;
  }

  const opKey = "_space_group_symop_magn_operation_xyz";
  const ssgKey = "_space_group_symop_magn_ssg_operation_algebraic";
  const ordinary = rows(opKey), superspace = rows(ssgKey);
  const staticRows = rows("_atom_site_moment_crystalaxis_x");
  const fourierRows = rows("_atom_site_moment_fourier_atom_site_label");
  if (!ordinary.length && !superspace.length && !staticRows.length && !fourierRows.length) return null;

  // Parent k vectors describe ordering already encoded in a commensurate
  // magnetic cell. Only the cell wave vectors define internal coordinates.
  const waves = rows("_cell_wave_vector_seq_id")
    .sort((a,b) => number(a._cell_wave_vector_seq_id) - number(b._cell_wave_vector_seq_id));
  const q = waves.map(row => axes.map(axis => required(row, "_cell_wave_vector_" + axis)));
  const dimension = q.length;
  if ((superspace.length || fourierRows.length) && (!dimension || dimension > 3 ||
      number(block.vals._cell_modulation_dimension ?? dimension) !== dimension)) {
    throw Error("Expected one to three independent cell wave vectors for this magnetic modulation.");
  }
  const harmonics = new Map();
  for (const row of rows("_atom_site_fourier_wave_vector_seq_id")) {
    const coefficients = waves.map(wave => required(row,
      "_atom_site_fourier_wave_vector_q" + wave._cell_wave_vector_seq_id + "_coeff"));
    harmonics.set(row._atom_site_fourier_wave_vector_seq_id, coefficients);
  }

  const labels = new Set(structure.atoms.map(atom => atom.name));
  const moments = new Map();
  function moment(label) {
    if (!labels.has(label)) throw Error("Unknown magnetic atom site " + label + ".");
    if (!moments.has(label)) moments.set(label, {base:[0,0,0], terms:new Map()});
    return moments.get(label);
  }
  for (const row of staticRows) {
    const site = moment(row._atom_site_moment_label ?? row._atom_site_label);
    site.base = axes.map(axis => required(row, "_atom_site_moment_crystalaxis_" + axis));
  }
  for (const row of fourierRows) {
    const site = moment(row._atom_site_moment_fourier_atom_site_label);
    const axis = axes.indexOf(row._atom_site_moment_fourier_axis?.toLowerCase());
    const id = row._atom_site_moment_fourier_wave_vector_seq_id;
    if (axis < 0) throw Error("Expected crystal-axis Fourier components x, y and z.");
    if (!harmonics.has(id)) throw Error("Missing magnetic Fourier wave vector " + id + ".");
    if (!site.terms.has(id)) {
      site.terms.set(id, {coefficients:harmonics.get(id), cos:[0,0,0], sin:[0,0,0]});
    }
    const term = site.terms.get(id);
    term.cos[axis] = required(row, "_atom_site_moment_fourier_param_cos");
    term.sin[axis] = required(row, "_atom_site_moment_fourier_param_sin");
  }
  // A zero average does not imply zero moment in a modulated structure.
  for (const [label, site] of moments) {
    if (!site.base.some(Boolean) && ![...site.terms.values()].some(t => t.cos.some(Boolean) || t.sin.some(Boolean))) {
      moments.delete(label);
    }
  }

  // Invert the internal block once per symmetry operation. It can permute,
  // negate or mix wave-vector coordinates.
  function inverse(matrix) {
    const n = matrix.length;
    const a = matrix.map((row,i) => [...row, ...matrix.map((_,j) => Number(i === j))]);
    for (let i = 0; i < n; i++) {
      const pivot = a.findIndex((row,j) => j >= i && Math.abs(row[i]) > 1e-10);
      if (pivot < 0) throw Error("Singular magnetic superspace operation.");
      [a[i], a[pivot]] = [a[pivot], a[i]];
      a[i] = a[i].map(x => x / a[i][i]);
      for (let j = 0; j < n; j++) {
        if (j !== i) a[j] = a[j].map((x,k) => x - a[j][i]*a[i][k]);
      }
    }
    return a.map(row => row.slice(n));
  }
  function splitOperation(value, variables) {
    const fields = value.split(",");
    const sign = number(fields.pop());
    if (Math.abs(sign) !== 1) throw Error("Expected magnetic time reversal +1 or -1.");
    const matrix = parseSymmetry(fields.join(","), variables);
    if (matrix.slice(0,3).some(row => row.slice(3,-1).some(Boolean))) {
      throw Error("Invalid physical coordinates in magnetic superspace operation.");
    }
    return {matrix, sign};
  }
  function xyzString(op) {
    return op.map(row => {
      let field = "";
      for (const [i, axis] of axes.entries()) {
        const x = row[i];
        if (x) field += (x < 0 ? "-" : field ? "+" : "") + (Math.abs(x) === 1 ? "" : Math.abs(x)) + axis;
      }
      if (row[3]) field += (row[3] > 0 ? "+" : "") + Number(row[3].toFixed(10));
      return field;
    }).join(",");
  }
  const transforms = new Map();
  if (ordinary.length || superspace.length) {
    const key = superspace.length ? ssgKey : opKey;
    const variables = superspace.length ? Array.from({length:3+dimension}, (_,i) => "x"+(i+1)) : axes;
    const centerKey = key.replace("_operation_", "_centering_");
    const centers = rows(centerKey).map(row => splitOperation(row[centerKey], variables));
    if (!centers.length) centers.push(splitOperation(variables.join(",") + ",+1", variables));
    for (const {matrix} of centers) {
      if (matrix.some((row,i) => row.slice(0,-1).some((x,j) => x !== Number(i === j)))) {
        throw Error("Expected a magnetic centering translation.");
      }
    }
    const operations = superspace.length ? superspace : ordinary;
    if (operations.length * centers.length * structure.atoms.length > 2500000) {
      throw Error("The asymmetric unit is too large to expand with these magnetic operations.");
    }
    const projected = new Map();
    for (const row of operations) {
      const {matrix, sign} = splitOperation(row[key], variables);
      const internal = matrix.slice(3);
      const inv = inverse(internal.map(r => r.slice(3,-1)));
      for (const center of centers) {
        const offsets = matrix.map((r,i) => r.at(-1) + center.matrix[i].at(-1));
        const op = matrix.slice(0,3).map((r,i) => [...r.slice(0,3), offsets[i]]);
        // Internal centering and time reversal can project to the same 3D operation.
        const xyz = xyzString(op);
        if (projected.has(xyz)) continue;
        projected.set(xyz, op);
        transforms.set(op, {sign:sign*center.sign, inv,
          coupling:internal.map(r => r.slice(0,3)), shifts:offsets.slice(3)});
      }
    }
    // Use exactly these spatial operations for atoms, ADPs, density, bonds,
    // the structure editor, g(r) and average-structure CIF export.
    structure.ops = [...projected.values()];
    structure.operations = [...projected.keys()];
    structure.symmetrySource = superspace.length ? "Magnetic superspace symmetry" : "Magnetic space group symmetry";
  }

  // M'(H r + W u + t) = timeSign det(R) R M(u). Evaluate on the physical
  // section u' = Q f using the actual translated site, including boundary
  // copies. r is the original asymmetric-unit position, before wrapping.
  function momentAt(atom, op, f) {
    const site = moments.get(atom.name);
    if (!site) return null;
    const transform = transforms.get(op);
    const m = site.base.slice();
    if (site.terms.size) {
      let u = multiply(q, f);
      if (transform?.inv.length) {
        u = multiply(transform.inv, u.map((x,i) =>
          x - dot(transform.coupling[i], atom.pos) - transform.shifts[i]));
      }
      for (const {coefficients, cos, sin} of site.terms.values()) {
        const angle = 2*Math.PI*dot(coefficients, u);
        const c = Math.cos(angle), s = Math.sin(angle);
        for (let i = 0; i < 3; i++) m[i] += cos[i]*c + sin[i]*s;
      }
    }
    const [[a,b,c],[d,e,g],[h,j,k]] = op;
    const det = a*(e*k-g*j) - b*(d*k-g*h) + c*(d*j-e*h);
    const sign = (transform?.sign ?? 1) * det;
    // Crystal-axis components refer to unit vectors, not fractional lengths.
    const fractional = m.map((x,i) => x / structure.cell[i]);
    const rotated = op.map(row => sign*dot(fractional, row));
    return axes.map((_,i) => rotated.reduce((sum,x,j) => sum + x*structure.basis[j][i], 0));
  }
  return {
    moments, momentAt, q,
    group:block.vals._space_group_magn_ssg_name || block.vals._space_group_magn_name_bns,
    parentVectors:rows("_parent_propagation_vector_kxkykz").map(row =>
      [row._parent_propagation_vector_id, row._parent_propagation_vector_kxkykz])
  };
}
