# Crystal Gallery data sources and limitations

See [Crystal Gallery in the repository README](../README.md#crystal-gallery) for instructions on editing structural characteristics, adding materials and structure types, validating the catalog and publishing changes.

## Starter data and scope

The initial 650 files are standardized conventional cells derived from the [JARVIS-DFT 3D dataset](https://doi.org/10.6084/m9.figshare.6815699) (`jdft_3d-12-12-2022.json`). The source calculations use optB88-vdW. Each CIF contains the JVASP identifier and a link to its NIST record. See [Choudhary et al. (2020)](https://doi.org/10.1038/s41524-020-00440-1) for the underlying calculations.

Structures were grouped by composition, space group and occupied Wyckoff sites, then selected by chemistry and geometry. The [AFLOW Encyclopedia of Crystallographic Prototypes](https://aflow.org/prototype-encyclopedia/) provided a reference for structure names and example families. The cells were standardized with spglib at 0.01 Å tolerance. Gemmi was used to verify the explicit symmetry operations and expanded site counts. The CIFs contain symmetry-independent sites and full occupancies. The source models do not supply experimental displacement parameters.

A formula can occur in several types. Some entries describe hypothetical, metastable or high-temperature phases. A calculated band gap is specific to the model and method. Check the cited record before using a structure for quantitative work.
