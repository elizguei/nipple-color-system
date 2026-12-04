# Studio / Chromatic provenance · V1.0.0

Five deterministic SVG design studies use one to three separately authorised accession colours. The same ordered selection is mapped to explicit roles; reordering changes the composition without changing the source records. Neutral supporting colours are design constants, not body-derived accessions.

| Study | Role of the selected colours | Question |
| --- | --- | --- |
| Poster | Ground, primary form, secondary form | Visual hierarchy through scale and position |
| Editorial | Spine, image field, ring / index | Colour as a publication language |
| Pattern | Repeated triangular modules | Repetition and adjacency |
| Interface | Outer field, image field, form / control | Functional information and contrast |
| Sheet | Indexed swatches | Specification and origin |

The artwork carries a source register. The matching receipt records the study, date (UTC), edition, IDs, actual sRGB values, assigned roles, L* and C*. A separate JSON manifest supports repeatable selection and documents whether thumbnails were embedded. The collection's existing permission gate remains in force. Only authorised receipt thumbnails already available in the local dataset are eligible; an additional checkbox can suppress all images in the export. The source ID and colour remain when images are omitted. No original files or identifying metadata are embedded.

Min/max CIEDE2000 compare all unique pairs of the selected token sRGB colours, converted to Lab D65. They are not a measure of design quality, human similarity, preference, or measured tissue pigmentation. The five designs are exploratory prototypes, not validated experimental outcomes or material simulations. Source references are not a cryptographically verified certificate or a guarantee that public copies can be revoked.

## Update
This patch is based on the V0.5.0 Atlas inline fix and incorporates the V0.5.1 Studio intent. It contains no `data/`, `assets/`, author permissions, source images or private workspace. Do not overwrite local data with older patches. Run from the existing website folder: `node --test tests/studio-design.test.cjs`.

## V0.6.1 / layers and local export
Drag the grip to reorder colour roles (mouse/touch pointer events), or use the arrow controls or keyboard. All downloads reflect an ordered snapshot. PNG artwork and receipt, a combined PNG, two-page raster A4 PDF, colour-only social story (1080×1920) and post (1080×1350), and palette PNG/CSV/GPL join the existing SVG, ASE, CSS and JSON formats. Social exports always omit photographs, regardless of the local artwork checkbox. Optional system sharing depends on browser support; no social platform upload is performed by the website. All generation is local. The PDF is raster, not a calibrated print specification.

## V0.7.0 / plural colour and simulated checkout
The Studio now selects the retained cluster colours rather than each specimen's single representative swatch. Every colour token has a unique accession–palette-index ID; duplicate numerical colours are not merged. The colour-only chooser and pre-checkout compositions suppress specimen labels in the visible interface, but the site is not a blinded or private experiment. After checkout, source identifiers and exhibition crops are revealed, and the export options unlock. Editing the ordered selection or study requires a fresh checkout. No actual commerce occurs. See RESEARCH.md for the revised methodological position.

## V1.0.0 / Atlas-derived selection
The Studio also accepts up to three visitor-collected colours transferred from Atlas. Their origins have already been viewed. The source record includes the extraction method, requested K or raster coordinates when available. These colours do not constitute a source-blind choice.
