# Nipple Color System

**Participatory Chromatics & Bodily Provenance**  
Yu-Chien Kuei / KUEIARTS / Xenoesis Lab · V1.0.0 · Public research prototype

A participatory chromatic system for the abstraction, circulation and provenance of intimate bodily colour. Nipple Color System extends the artist’s physical colour fan and asks how intimate bodily differences become selectable design resources. Through computational extraction, visitor selection and simulated checkout, it reconnects selected colours to their individual photographic origins without reducing a body to a single colour identity.

![Conceptual model: multiple colours per source](assets/research/chromatic-multiplicity.svg)

## Research instrument

| Section | Research operation |
| --- | --- |
| Collection | Flowing multi-colour index, photographic source inspection and pinning |
| Atlas | Automatic extraction (1–32 requested colours), manual sampling, personal archive, weighted within/between comparison, colour coordinates and matrix |
| Studio | Anonymous-looking (not blind) colour selection, ordered layers, five studies, simulated checkout, source receipt and design exports |
| Laboratory | Local paired preference reflection; not a controlled study |
| About | Research position, method, ethics, original work and authorship |

![Two research paths](assets/research/participation-paths.svg)

Diagrams are conceptual; the bundled collection is synthetic, not participant data. No empirical claim is made about populations, pigmentation or a causal preference effect.

## Run locally

Node.js 20+ (22 recommended). No runtime dependency installation is required for the browser application.

```sh
npm test
npm run preview
```

Open `http://127.0.0.1:8765/`. HTTP is needed to read image pixels reliably. The preview server binds only to loopback. All selection and extraction take place in the browser; no analytics, API or remote upload is implemented. A refresh clears the personal archive, so export before closing.

## Downloads

Artwork and receipt SVG/PNG, combined artwork, raster PDF, colour-only social PNG, ASE/GPL/CSS/CSV/JSON and personal palette exports. The personal archive supports up to 512 records; individual composition templates use up to three colours. Real colour reuse and downloadable photo inclusion require separate permissions. No physical colour matching, ownership or cryptographic authentication is claimed.

## Research & reproducibility

- [Research framework and references](docs/RESEARCH.md)
- [Data specification](docs/DATA.md)
- [Studio methods](docs/STUDIO.md)
- [Validation and limitations](docs/VALIDATION.md)
- [Release and publishing procedure](docs/RELEASE.md)

## Publication and rights

This repository is the synthetic demonstration and source-code edition. The curator's actual exhibition edition must stay outside Git history, including derived records and receipt thumbnails. Publish reviewed exhibition files on a separate static website if appropriate; keep the website and images on the same origin for pixel extraction. Public display still allows copying, and no hosting method guarantees recall of downloaded images. The software is MIT-licensed; see [data and artwork rights](DATA-RIGHTS.md) for material not covered by that licence.

## Authors

Yu-Chien Kuei / [KUEIARTS](https://www.kueiarts.com/) / Xenoesis Lab. Independent artistic research; no affiliation with or endorsement by MIT is implied.

## Interface documentation

These screenshots were captured from the synthetic demonstration; no human images are included.

[Collection](docs/previews/collection.png) · [Atlas](docs/previews/atlas.png) · [Studio](docs/previews/studio.png) · [About](docs/previews/about.png)
