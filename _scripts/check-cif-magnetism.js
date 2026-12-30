// node _scripts/check-cif-magnetism.js [directory containing the eight Bilbao examples]
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Run just the bundled CIF reader and site expansion without starting WebGL.
const source = name => fs.readFileSync(path.join(__dirname, "../assets/js/cif-viewer", name), "utf8");
const app = source("app.js");
const reader = {};
vm.runInNewContext(app.slice(app.indexOf("var Ho={groups"), app.indexOf("function qp(")), reader);
vm.runInNewContext(source("magnetic.js"), reader);
function load(text) {
  const [block] = reader.e1(text);
  const structure = reader.t1(block);
  const model = structure.magnetic = reader.readViewerMagnetism(block, structure, reader.En, reader.parseViewerSymmetry);
  const sites = reader.Sr(structure, true, true);
  function at(label, f) {
    const site = sites.find(s => s.mix.some(a => a.name === label) && s.position.every((x,i) =>
      Math.abs(x-f[i]-Math.round(x-f[i])) < 2e-5));
    assert.ok(site, "Missing site " + label + " at " + f);
    const i = site.mix.findIndex(a => a.name === label);
    return model.momentAt(site.mix[i], site.operations[i], f);
  }
  return {model, sites, at, structure};
}
function near(actual, expected, tolerance = 1e-5) {
  assert.ok(actual.every((x,i) => Math.abs(x-expected[i]) < tolerance), actual + " != " + expected);
}

const crystal = `data_test
_cell_length_a 4
_cell_length_b 4
_cell_length_c 6
_cell_angle_alpha 90
_cell_angle_beta 90
_cell_angle_gamma 120
loop_
_atom_site_label
_atom_site_fract_x
_atom_site_fract_y
_atom_site_fract_z
Fe1 1/4 0 0
`;
assert.equal(load(crystal).model, null);
const axial = load(crystal + `
loop_
_space_group_symop_magn_operation.xyz
x,y,z,+1
y,x,z,+1
loop_
_space_group_symop_magn_centering.xyz
x,y,z,+1
x,y,z+1/2,-1
loop_
_atom_site_moment.label
_atom_site_moment.crystalaxis_x
_atom_site_moment.crystalaxis_y
_atom_site_moment.crystalaxis_z
Fe1 1.0(1) 0 2
`);
assert.equal(axial.sites.length, 4);
near(axial.at("Fe1",[0,.25,0]), [.5,-Math.sqrt(3)/2,-2]);
near(axial.at("Fe1",[0,.25,.5]), [-.5,Math.sqrt(3)/2,2]);

const spiral = load(crystal + `
_cell_modulation_dimension 2
loop_
_cell_wave_vector_seq_id
_cell_wave_vector_x
_cell_wave_vector_y
_cell_wave_vector_z
1 .17 0 0
2 0 .17 0
loop_
_space_group_symop_magn_ssg_operation.algebraic
x1,x2,x3,x4,x5,+1
x2,x1,x3,x5+1/4,x4-1/4,-1
loop_
_atom_site_Fourier_wave_vector.seq_id
_atom_site_Fourier_wave_vector.q1_coeff
_atom_site_Fourier_wave_vector.q2_coeff
7 2 -1
loop_
_atom_site_moment_Fourier.atom_site_label
_atom_site_moment_Fourier.axis
_atom_site_moment_Fourier.wave_vector_seq_id
_atom_site_moment_Fourier_param.cos
_atom_site_moment_Fourier_param.sin
Fe1 z 7 1 2
`);
const phase = 2*Math.PI*(2*(.17*1.25+.25)-(.17*2-.25));
near(spiral.at("Fe1",[2,1.25,0]), [0,0,Math.cos(phase)+2*Math.sin(phase)]);
console.log("Passed ordinary CIF, axial symmetry, time reversal and mixed Fourier harmonic checks.");

if (process.argv[2]) {
  function sample(name, count, independent, magnetic) {
    const result = load(fs.readFileSync(path.join(process.argv[2], name + ".mcif"), "utf8"));
    assert.equal(result.sites.length, count, name);
    assert.equal(result.model.moments.size, independent, name);
    const exported = load(reader.u1(result.structure));
    assert.equal(exported.model, null, name);
    assert.equal(exported.sites.length, count, name + " average-structure CIF");
    const spins = result.sites.filter(site => result.model.moments.has(site.mix[0].name));
    assert.equal(spins.length, magnetic, name);
    for (const site of spins) {
      assert.ok(result.at(site.mix[0].name,site.position).every(Number.isFinite), name);
    }
    return result.at;
  }
  const mn = sample("0.1_LaMnO3",20,1,4);
  near(mn("Mn",[0,0,.5]),[3.87,0,0]);
  near(mn("Mn",[0,.5,.5]),[-3.87,0,0]);
  const co = sample("1.0.3_CsCoBr3",90,2,18);
  near(co("Co1_1",[1/3,2/3,.5]),[0,0,3.02]);
  near(co("Co1_2",[0,1/3,0]),[.51,0,2.98]);
  const fe = sample("1.1.2_RbFe(MoO4)2",12,1,1);
  near(fe("Fe1",[0,0,0]),[0,-3.9,0]);
  near(fe("Fe1",[1,0,0]),[3.9*Math.sqrt(3)/2,1.95,0],2e-5);
  const cu = sample("1.5_YBa2Cu3O6+d",24,1,16);
  assert.equal(cu("Cu1",[0,0,0]),null);
  near(cu("Cu2",[.5,0,.180515]),[-.47,0,0]);
  const mn2 = sample("2.1.2_MnGe",8,1,4);
  const k = 2*Math.PI*.16498;
  const x = k*.8616, y = k*1.8616;
  near(mn2("Mn1_1",[.8616,1.8616,.8616]),
    [Math.cos(y),-Math.sin(x),Math.cos(x)-Math.sin(y)].map(v => v*1.283));
  // The second operation reverses both phases, translates the first by a
  // half-period and rotates the axial vector by 180 degrees around c.
  const a = Math.PI - k*.1384, b = -k*.6384;
  near(mn2("Mn1_1",[.6384,.1384,.3616]),
    [-Math.cos(a),Math.sin(b),Math.cos(b)-Math.sin(a)].map(v => v*1.283));
  const ni = sample("2.3_HoNiO3",80,8,32);
  const beta = 90.084*Math.PI/180;
  near(ni("Ni1_1",[.25,0,0]),[.9+1.1*Math.cos(beta),0,1.1*Math.sin(beta)]);
  const mn3 = sample("3.1.1_MnGe",8,1,4);
  near(mn3("Mn1",[1.8616,.8616,.8616]),
    [Math.cos(x)-Math.sin(x),Math.cos(x)-Math.sin(y),Math.cos(y)-Math.sin(x)].map(v => v*1.048));
  const ho = sample("3.3_Ho2RhIn8",88,4,16);
  near(ho("Ho1_2",[.5,0,.3451]),[0,0,-7.5]);
  console.log("Passed all eight magnetic CIF examples.");
}
