> Authored by <a target="_blank" href="https://www.iris2020.net">Yuanpeng Zhang</a>.

> Original Beautiful Jekyll template created by <a target="_blank" href="https://github.com/daattali/beautiful-jekyll">Dean Attali</a>.

## Notes on Crystal Gallery Configuration in the Backend

Each structure type has **one YAML file** for its text and material table, and **one matching folder** for its CIF files. Jekyll builds the catalog automatically. Adding entries requires no HTML or JavaScript changes.

| What to change | Where to edit | Example |
| --- | --- | --- |
| Type name, symmetry, structural characteristics, introduction link and materials | `_data/crystal_gallery/<id>.yml` | [cd-i2.yml](_data/crystal_gallery/cd-i2.yml) |
| Structure displayed in 3D and offered for download | `assets/crystal-gallery/<id>/<filename>.cif` | [CdI2.cif](assets/crystal-gallery/cd-i2/CdI2.cif) |
| Type selected when the page opens | `gallery-default` in [crystal-gallery.html](crystal-gallery.html) | `perovskite` |

The ID is the YAML filename without `.yml`. Use lowercase letters, digits and hyphens. The ID must match the folder name exactly. You can change the displayed `name` without renaming the file or breaking links.

### Edit the structural characteristics below the viewer

Open the type's YAML file and edit the top-level `description` and `characteristics` fields. For example, [cadmium iodide](_data/crystal_gallery/cd-i2.yml) uses these fields.

```yaml
description: "Edge-sharing octahedra form sheets with one anion–metal–anion sandwich per unit cell."
characteristics:
  Coordination: "In CdI₂, six I atoms surround Cd. Each I belongs to three CdI₆ octahedra within the same sheet."
  Stacking: "Cd fills the octahedral gaps between alternate pairs of iodine planes. The 1T repeat places successive metal sheets directly above one another."
```

- **`description`** is the highlighted summary. Lead with the feature that makes this structure recognizable.
- **`characteristics`** is optional. Each indented key becomes a label and its value becomes the accompanying text. Add, rename, reorder or remove rows as needed. For example, [pyrochlore](_data/crystal_gallery/pyrochlore.yml) includes an `In the viewer` row.
- These fields apply to **every material in the type**. Name the example compound when a detail is specific to it. Use plain text with Unicode subscripts here. The viewer displays HTML and Markdown literally.
- The separate top-level `note` appears above the materials table. Use it for information about sources, calculation methods or phase conditions.

### Choose an introduction for a structure type

Add a top-level `introduction` block alongside `characteristics` in the type's YAML file. The gallery displays the link below the structural characteristics for all materials of that type. Omit the block to hide the link.

```yaml
introduction:
  title: "Cadmium iodide layers"
  source: "Wikipedia"
  url: "https://en.wikipedia.org/wiki/Cadmium_iodide#Crystal_structure"
```

Use a short topic label for `title`, the publisher or site name for `source`, and a direct link for `url`. Prefer the English Wikipedia article or section that explains the structure. If it only describes the mineral or covers a different phase, use a university tutorial, the [AFLOW Encyclopedia of Crystallographic Prototypes](https://aflow.org/prototype-encyclopedia/) or a paper that explains the relevant arrangement.

Check the name, symmetry and coordination against the source. For a polytype or polymorph, specify which one the viewer shows. Open the link to verify that it lands on the intended section. Keep the source for each individual CIF in its own material row.

### Add a material to an existing type

1. Copy the CIF into the type's folder. For example, a cubic KMnF₃ structure would go in `assets/crystal-gallery/perovskite/KMnF3.cif`.
2. Append the following item under the existing `materials:` key in [perovskite.yml](_data/crystal_gallery/perovskite.yml). Keep the same indentation as the other rows.

   ```yaml
     - formula: "KMnF3"
       cif: KMnF3.cif
   ```

3. Add any known metadata from the table below. To make this material open when the type is selected, set the top-level `representative` to `KMnF3.cif`. Otherwise keep the existing representative.

| Material field | What to enter |
| --- | --- |
| `formula` (required) | Quoted formula with ordinary digits, such as `"SrTiO3"`. The gallery displays the digits as subscripts. |
| `cif` (required) | Filename only, matching the file's capitalization. Each row in the type needs a distinct filename. |
| `name` | Short material name, phase, temperature or pressure. Use this to distinguish entries with the same formula. |
| `lengths` | Three positive numbers in Å, ordered a, b, c, such as `[3.9316, 3.9316, 3.9316]`. |
| `gap` | Numeric band gap in eV. Omit if unknown. Use `0` only for a reported zero. |
| `source` | Citation or accession number, such as `JVASP-8082`. |
| `url` | HTTP or HTTPS link to the source record. |

The table follows YAML order and can contain more than ten materials. The viewer reads the unit cell and atomic positions directly from the CIF. Keep the metadata consistent with the file when you replace it. Include cell lengths, cell angles and fractional or Cartesian atomic coordinates. Explicit symmetry operations help distinguish alternative space-group settings.

### Add a structure type

For a diamond cubic entry, create `assets/crystal-gallery/diamond/`, put your `C.cif` there, and create `_data/crystal_gallery/diamond.yml` with the following contents.

```yaml
name: "Diamond cubic"
group: "Cubic · Fd-3m (No. 227)"
description: "Each atom has four neighbors in a tetrahedral arrangement."
characteristics:
  Connectivity: "Each carbon atom links to four others in a three-dimensional network."
  Bond angle: "The ideal C–C–C angle is about 109.5°."
introduction:
  title: "Diamond cubic structure"
  source: "Wikipedia"
  url: "https://en.wikipedia.org/wiki/Diamond_cubic"
representative: C.cif
materials:
  - formula: "C"
    name: "Diamond"
    cif: C.cif
```

Use `name` for the picker label, `group` for the crystal system and space group, and `description` for the summary. These fields and at least one material are required. The picker sorts types alphabetically by name. If you omit `representative`, the first material opens by default.

To change the starting type, set `gallery-default: diamond` in the page's YAML front matter. A direct link such as `/crystal-gallery.html?type=perovskite&cif=BaTiO3.cif` opens a specific entry. The **Example** button targets `rock-salt/NaCl.cif` in [the gallery script](assets/js/crystal-gallery.js).

### Validate, preview and publish

Run these commands from the repository root with Ruby and the site's Bundler dependencies installed.

```powershell
ruby _scripts/check-crystal-gallery.rb
bundle exec jekyll serve
```

The [checker](_scripts/check-crystal-gallery.rb) validates required fields, characteristic labels and text, filenames and capitalization, duplicate file references, and representative entries. For each introduction it checks the title, source and HTTP or HTTPS URL format offline. Open the [local gallery](http://localhost:4000/crystal-gallery.html) to inspect the model, site count, descriptions, introduction link and download. Opening the HTML directly from disk skips Jekyll.

Commit the YAML and corresponding CIFs together and push through the usual site workflow. Jekyll renders [the catalog template](assets/crystal-gallery/catalog.json) from the YAML files. Leave the template and generated `_site` files alone when adding entries.

The starter data consists of calculated structures. See [data sources and limitations](docs/crystal-gallery.md) for provenance and the preparation method. When adding measured structures or mixing sources, update the type's `note` and each material's source information accordingly.
