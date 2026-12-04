# Nipple Color System

**Participatory Chromatics & Bodily Provenance**  
Yu-Chien Kuei / KUEIARTS / Xenoesis Lab · V1.0.0

![Version: v1.0.0](https://img.shields.io/badge/version-v1.0.0-777777?style=flat) [![Code: MIT](https://img.shields.io/badge/code-MIT-777777?style=flat)](LICENSE) [![Research: CC BY-NC 4.0](https://img.shields.io/badge/research-CC%20BY--NC%204.0-777777?style=flat)](RIGHTS.md)

[**Launch the artwork ↗**](https://kueiarts.github.io/nipple-color-system/) · [Research framework](docs/RESEARCH.md) · [Run locally](#run-locally)

Nipple Color System is a participatory colour archive and critical design instrument developed from an earlier physical colour fan. It asks what happens to the meaning of an intimate bodily colour when it is chosen as a design material before its specific photographic origin is disclosed. The work connects photographic representation, the circulation of colour, and the provenance of bodily contributions.

The interface is designed as a white research gallery: neutral surfaces keep attention on the colours, restrained typography separates interpretation from measurement, and accession labels maintain the traceability of the image-derived material. Rather than a single colour picker, the system comprises five spaces with distinct roles in the inquiry.

## 01 / Collection — Colour as an archive

![Photographic collection and chromatic index](https://nipple-color-system.pages.dev/docs/readme-gallery/01-collection.jpg)

The interface borrows the visual language of commercial colour catalogues, pairing intimate photographs with standardised swatches and accession numbers. The moving chromatic index presents retained cluster colours as a field of differences, rather than assigning one definitive shade to each body. Selecting a colour traces it back to its source. The grayscale reveal and pinning modes regulate how the photograph enters the act of looking, while retaining its provenance.

## 02 / Atlas — A body of colours

![Chromatic landscape in CIELAB space](https://nipple-color-system.pages.dev/docs/readme-gallery/02-landscape.png)

**Chromatic landscape.** Each point represents a retained cluster colour; its area reflects its share of sampled pixels. Alternative CIELAB projections and the within-source and between-source comparisons expose variation that a single representative swatch would obscure. The layout makes numerical colour relationships inspectable without treating them as measures of bodily resemblance.

![Photographic source, quantised representation and extracted palette](https://nipple-color-system.pages.dev/docs/readme-gallery/03-extraction.png)

**Chromatic extraction.** The visitor can request 1–32 colours from a photograph or manually sample a raster pixel. Showing the photograph alongside its quantised representation makes the consequences of computational selection visible. A session-local personal archive preserves selected colours and their sampling records across sources. Extraction is a representational decision, not a calibrated measurement of pigmentation.

## 03 / Studio — Made of us

![Studio workbench with a three-colour composition](https://nipple-color-system.pages.dev/docs/readme-gallery/04-studio.png)

**Selection before disclosure.** Visitors choose up to three authorised colour records without initially seeing their specific photographic origins, then arrange their roles in a composition. Poster, editorial, pattern, interface and sheet studies translate the same palette into different design contexts. A familiar design workflow temporarily separates colour from the body as an image, while the underlying accession remains attached to the material.

![Completed composition and source receipt after simulated checkout](https://nipple-color-system.pages.dev/docs/readme-gallery/05-provenance.png)

**Checkout as a critical interface.** A simulated commercial transaction reconnects the selected colours with the photographs that contributed them. The numerical colours do not change, but their context does. The receipt records accession, colour and design role rather than ownership; no payment occurs. Downloadable artwork and palette files extend the design workflow, with photographic receipt exports subject to separate permissions. Colours brought from Atlas already have known origins: this is a staged disclosure, not anonymisation or experimental blinding.

## 04 / Laboratory — Same colour. Different meaning

![Illustrative paired comparison after two passes of scripted ratings](https://nipple-color-system.pages.dev/docs/readme-gallery/06-laboratory.png)

A paired reflection invites visitors to rate the same swatches before and after a description of their bodily origins. The interface makes the change in context explicit while keeping the colours unchanged. This is an exploratory personal reflection, not a controlled study; the title and public archive already prime expectations. Responses remain in the browser. The screenshot shows the comparison interface with scripted illustrative ratings chosen to demonstrate increases, decreases and no change; these values are not participant responses or research findings. No preference effect is inferred from this example.

## 05 / From a physical archive

![Original fan-bound photographic colour archive](https://nipple-color-system.pages.dev/assets/original-artwork/original-artwork-01.png)

The digital instrument extends an earlier physical colour fan that placed intimate photographs inside the familiar format of a commercial swatch reference. The software makes extraction, selection and circulation interactive, retaining the original work’s tension between bodily intimacy and standardised design materials.

![One body, many colours: conceptual diagram](assets/research/chromatic-multiplicity.svg)

![Two participation paths: Atlas and Studio](assets/research/participation-paths.svg)

The diagrams distinguish source-visible extraction in Atlas from source-withheld composition in Studio. Both retain chromatic provenance. Angélica Dass’s *Humanæ*, Bowker and Star’s work on classification, and Palmer and Schloss’s ecological valence theory provide relevant precedents. The work proposes an artistic mechanism for interrogating representation, valuation and circulation, not a new colour science or a demonstrated causal preference effect. These diagrams are conceptual models, not empirical findings.

## Run locally

Node.js 20+ (22 recommended). No runtime dependency installation is required for the browser application.

```sh
npm test
npm run preview
```

Open `http://127.0.0.1:8765/`. HTTP is needed to read image pixels reliably. The preview server binds only to loopback. Local fixtures are synthetic; the canonical hosted website fetches the reviewed archive from a separate asset host. Selection and extraction take place in the browser, with no analytics or visitor upload implemented. Refreshing clears the personal archive; export before closing.

## Research & reproducibility

- [Research framework and references](docs/RESEARCH.md)
- [Data specification](docs/DATA.md)
- [Studio methods](docs/STUDIO.md)
- [Validation and limitations](docs/VALIDATION.md)
- [Release and publishing procedure](docs/RELEASE.md)

The current photographs are uncalibrated. Illumination, processing and crop selection affect the colour values. Cluster weights describe sampled pixels, not tissue surface area. No inference about biological pigmentation, diagnosis or populations is supported. See the research framework for proposed future evaluation and its ethical requirements.

## Publication and rights

<a href="https://creativecommons.org/licenses/by-nc/4.0/" rel="license"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/licenses/cc-by-nc-dark.svg"><img src="assets/licenses/cc-by-nc-light.svg" alt="CC BY-NC 4.0" width="78" height="24"></picture></a>

The repository contains source code and synthetic local fixtures. The canonical website retrieves the reviewed photographic archive from a separate Cloudflare Pages asset host. README documentation images are externally hosted and outside Git history. Photographs in the live archive and documentation remain subject to their respective permissions; public display does not confer unrestricted redistribution or ownership. Public copies and image-proxy caches may persist even after removal at the source. Open-source software does not entail open participant data. The software remains [MIT-licensed](LICENSE). Original research prose and the specified conceptual diagrams are additionally offered under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). This CC grant excludes photographs, artwork, interface screenshots, participant-derived records and third-party material; existing MIT grants remain in effect. See [licensing & rights](RIGHTS.md) for the exact scope and [data and artwork rights](DATA-RIGHTS.md) for the permission model.

## Author

Yu-Chien Kuei / [KUEIARTS](https://www.kueiarts.com/) / Xenoesis Lab. Independent artistic research; no affiliation with or endorsement by MIT is implied.
