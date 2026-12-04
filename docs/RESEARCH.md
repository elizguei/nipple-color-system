# Nipple Color System / Participatory Chromatics & Bodily Provenance

Public research prototype / V1.0.0

> Licensing: original research prose is additionally offered under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Existing MIT grants remain effective. Photographs, participant records and third-party content are excluded from the CC grant. See [licensing & rights](../RIGHTS.md).

## Research position
The original artwork originates in the artist’s experience of bodily pigmentation and socially constructed expectations. Its appropriation of the commercial colour fan situates intimate photographs within a system ordinarily used to specify and circulate commodities. The extension retains this tension rather than treating the body as a neutral source of colour.

**Research question:** What happens to the meaning of an intimate bodily colour when it is chosen as a design material before its specific photographic origin is disclosed?

Three connected operations constitute the prototype: (1) preserve plurality within each photographic accession, (2) temporarily withhold source labels while a visitor composes with colour, and (3) reconnect the chosen colours to the contributing photographs through a simulated checkout and source receipt. Checkout is an artistic device, not a sale, a transfer of ownership, or an entitlement to a person's body. The intervention makes a normally invisible dependency visible. Its intellectual contribution is the articulation of a specific critical design mechanism, not a claim to have invented colour extraction or established a new psychological effect.

## Research questions
1. Representation: how does the choice of colour extraction and resolution transform a bodily photograph into an individual palette?
2. Valuation: how does the staged disclosure of an intimate source invite reconsideration of a previously chosen colour?
3. Provenance: which source and method records can remain attached as image-derived colour circulates in design?

These are questions addressed by the instrument, not established empirical findings. The workflow diagrams are explanatory models with illustrative colours.

## Method
- Collection: one photographic accession per contributor in the current archive. Each has a representative colour and up to five weighted cluster colours. Studio uses the cluster records rather than treating a representative colour as the entirety of a body. For each authorised accession, the token ID is the accession plus its one-based palette index (e.g. NC-0001-P01). Equal HEX values can belong to distinct records. Selection order and role are retained in exports.
- Atlas: visitors define the resolution of an image-derived palette (requested K = 1–32), or choose a pixel manually. A deterministic 128 × 128 raster and regular 2-pixel stride yield 4,096 sampled pixels for CIELAB k-means with observed-pixel representatives. The displayed quantisation assigns each analysis pixel to its nearest representative in Euclidean Lab. Actual cluster count may be smaller than requested K. Manual coordinates refer to that raster, not physical locations or calibrated tissue. The fixed landscape uses original retained clusters; point area is proportional to cluster share. The weighted within/between distance is E[ΔE₀₀] for independently sampled cluster records, including zero for identical draws. The advanced matrix retains representative swatches; the loss measure is a retained-palette summary, not reconstruction error.
- Personal archive: visitors can collect up to 512 authorised colour records, independently of Studio's three-layer limit. Multiple colours can originate from the same source; distinct methods or settings remain separate. Personal exports retain source IDs, requested K or coordinates and weights where applicable. Source photographs are omitted from personal archive downloads. Three selected colours can be transferred to Studio, with already-known origins. No server-side collection of visitor choices is implemented.
- Studio: ordered selection of one to three cluster colours; five deterministic composition types; checkout reveals specific source records. Source-photo inclusion in downloaded artworks is gated separately; public exhibition crops may appear on the checkout page. Social formats omit source photographs. A change in selection, order or composition type resets checkout. No payment, account or remote collection of selections is implemented.
- Laboratory: existing paired reflection is exploratory. Because visitors know the work's name and can inspect the archive, neither Studio nor Laboratory is blind. Selection and source disclosure are staged rather than secure concealment; mappings remain accessible in client data.

## Future evaluation (proposed, not performed)
A separate ethically reviewed protocol could present identical sRGB colour stimuli with random assignment to a specific intimate-source label or neutral label, counterbalance presentation order, and predefine preference and willingness-to-use outcomes. A second factor could be swatch versus identical design context. Record whether participants already know the artwork; do not interpret preference changes as measures of bodily worth or stigma without validated measures. Interviews could explore interpretation of the receipt, agency, and the relation between the design object and its source. Recruitment, consent, withdrawal procedures, analysis plan and data retention would be determined before recruitment. No human-subject results are claimed by the current site.

## Limits and ethics
Historical photographs are uncalibrated; colour depends on lighting, camera processing, crop and sampling. Cluster weights refer to sampled pixels only. No claim about population, ethnicity, diagnostic status, or true tissue colour is supported. Public display, colour reuse, and photo redistribution are distinct permissions. Original private files remain outside the public repository; public copies may persist. Open code does not entail open participant data. No institutional affiliation is implied.

## Related work and technical references
- Bowker, G. C. & Star, S. L. (1999). *Sorting Things Out: Classification and Its Consequences*. MIT Press. https://doi.org/10.7551/mitpress/6352.001.0001 — classification and standards have consequences; the extraction interface exposes one representational decision rather than treating it as given.
- Sharma, G., Wu, W. & Dalal, E. N. (2005). The CIEDE2000 color-difference formula: Implementation notes, supplementary test data, and mathematical observations. *Color Research & Application*, 30(1), 21–30. https://doi.org/10.1002/col.20070 — implementation and numerical reference tests, not validation of tissue measurement.
- Angélica Dass, Humanæ: https://angelicadass.com/photography/humanae/ — a photographic inventory that appropriates commercial colour codes to contest racial categorisation. This prototype addresses an intimate bodily site and the sequence of design selection and source revelation.
- Palmer, S. E. & Schloss, K. B. (2010). An ecological valence theory of human color preference. PNAS 107(19), 8877–8882. https://doi.org/10.1073/pnas.0906172107 — an empirical account relating colour preference to affective associations with objects. The project applies this as a relevant conceptual precedent, not as evidence that its own interface produces a particular result.
- MIT Media Lab, Critical Matter overview: https://www.media.mit.edu/groups/critical-matter/overview/ — a relevant research context for emotional, cultural and social dimensions of material systems, not an affiliation or endorsement.

## Participatory extraction
A commercial swatch often treats the number of available colours as a settled specification. Here the visitor controls the resolution and chooses which colours to retain. The operation redistributes representational choice, not ownership of a person or consent authority. Distinct visitor collections are possible interpretations of the same archive, not evidence of an objective number of bodily colours.

## Original artwork
The earlier physical colour fan established the tension between intimate photographs and the standardised format of a commercial swatch. The digital instrument extends this physical work through participatory extraction, selection and source disclosure. No participant images are bundled in the code release.
