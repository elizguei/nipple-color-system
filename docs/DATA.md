# Public data specification (schema 1)

Envelope: `{ "schema": 1, "kind": "released", "samples": [...] }`.

Record: `id` (NC- plus 4–6 digits, unique pseudonymous accession with no personal meaning), `hex` (six-digit sRGB), `palette` (1–5 objects with hex and positive weight summing to 1 within .001), `designUse` (boolean), `method` (`photo-uncalibrated`). Synthetic editions use `kind: synthetic` and `method: synthetic`; the two kinds are never mixed. All additional fields rejected. ID convention does not prove distinct people; the artist must assign and maintain one accession per intended individual contribution privately. Do not publish a private mapping. A record represents a contribution, not a demographic label.

Example (fictional only, not suitable as released data):

```json
{"schema":1,"kind":"synthetic","samples":[{"id":"NC-0001","hex":"#A57772","palette":[{"hex":"#A57772","weight":1}],"designUse":true,"method":"synthetic"}]}
```

A released record implies affirmative public colour-release permission verified outside the software. `designUse: true` indicates separate affirmative design reuse permission for that colour data, not ownership of the person, image, or any legal rights beyond the actual agreement. Public data is not guaranteed anonymous, and the UI cannot prevent copying of display-only values. If display-only copies are unacceptable, keep that record private. Do not assign a broad data licence without consent.

## Image and receipt manifests

The separate `data/photos.js` lists only accession IDs approved for photographic display. Each must match a released colour record and a reviewed `assets/specimens/NC-xxxx.jpg` exhibition crop. Source photographs and consent evidence remain private. The manifest is not a consent record. Local previews are transient and not part of the published manifest.

`data/receipt-thumbs.js` is separately authorised photo redistribution data, not open software. Curator builds remove stale crop files and prune receipt records to active, design-authorised accessions. A contributor removed from the active edition must be reviewed again before reuse is enabled. `designUse` must cover visitor re-extraction, not merely the original five colours. See DATA-RIGHTS.md.
