# Cuidance Illustration Library v1 — Foundation Audit

## What this package is
A preservation-first inventory of the ZIP batches provided by the Cuidance team. Original PNGs have not been recolored, masked, cropped, upscaled, or modified. This is an **audit and review package**, not a completed set of transparent or editable assets.

## Verified findings
- **59 distinct primary illustrations** from seven batches: D skincare (9), E hair care (10), F fragrance and bath (6), G body care (9), H tools (9), I ingredients (10), and J education (6).
- A second skincare ZIP contains the **same nine files** byte-for-byte: True.
- Ten `original_crop` files within Ingredients are **alternate crops**, not additional subjects, and are included in `Ingredient_Alternate_Crops/`.
- Every primary image is **1024 × 1024 RGB PNG** with no alpha channel. They have opaque backgrounds. No SVG source was found in these supplied batch ZIPs.
- Editorial artwork `00_Style_Reference/Approved_feature_composition_reference.png` is included to indicate the visual direction requested by the team, not to imply automatic matching.

## Start here
1. Open `Figma_Review_Catalog.html` in your browser. Search and filter the 59 thumbnails. It works locally without internet.
2. Open `Cuidance_Asset_Manifest.xlsx` to track individual review and light/dark production status.
3. Import images from `Originals/` into Figma for review. These PNGs are flattened and opaque; they do **not** provide editable individual shapes.
4. Review the `Contact_Sheets/` for fast category-wide comparison.

## Proposed production standard (NOT yet executed)
- Preserve original artwork and its identifiable subject.
- Create real-transparent, high-resolution PNG master for each *approved* illustration, checking against Quiet Paper `#F4F2EC` and dark background `#111714` (dark app background should be verified against tokens).
- Produce a coordinated dark version, not a simple color inversion. Review each variant on its actual Figma component.
- Genuine editable SVGs require intentional vector recreation of shapes; avoid embedding an existing PNG inside SVG and calling it editable.
- Create component-specific exports (square/rectangular/category/editorial) from masters only after approving safe areas, crops, and dimensions.
- Validate transparency by checking the alpha channel **and** manually inspecting grain, edges, cream areas, and halo defects.

## Status
The 59 primary files are **inventoried, not artistically approved as a group**. No automated transparency conversion or fake vectorization was performed.
