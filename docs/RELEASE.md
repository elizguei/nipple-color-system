# Release and deployment / V1.0.0

## Editions
- **Code repository / GitHub Pages:** only the supplied synthetic fixtures are committed; the canonical public site fetches the reviewed exhibition JSON and images from Cloudflare Pages. Do not copy data or assets from the curator's existing folder into it. `npm test` and `npm run check:public` are required before every commit; the latter rejects local participant-derived datasets and unexpected asset paths. It is a targeted check, not comprehensive secret scanning or verification of consent. CI runs both commands on push/PR. Branch publishing from `main` / root is suitable for this static site, after reviewing every file.
- **Exhibition edition:** keep the original curator kit outside Git. Confirm adult status and explicit photo display, derived colour display, reuse including visitor re-extraction, and downloadable photo redistribution separately. Re-run `node tools/author-permissions.cjs` only with confirmed grants. Use `node tools/prepare-exhibition.cjs --reviewed /absolute/path/to/new-exhibition-folder` to assemble a same-origin static site in a new directory; it does not upload or create a repository. Choose a host whose policy allows the approved artistic material, test HTTPS and withdrawals, and deploy only that folder. Do not add it to Git, including a private repository if withdrawal is essential. Public copies may persist. The project does not promise deletion from other people's devices.

## Withdraw a contribution
Remove its reviewed crop from `private-workspace/approved-photos/` while retaining any required private documentation under your research policy. Run the curator's `Update Collection.command` again. The new edition removes stale public crop files and thumbnails, and prunes design-use grants for removed IDs. The private stable ID mapping remains for continuity; reintroduction requires explicit permission review. To withdraw all records, run `node update-collection.cjs --reviewed --allow-empty` in `private-workspace` after emptying the approved folder. Then review local manifests and hosting copies, remove the old deployed files, and confirm new URLs no longer return the withdrawn assets. Review caches and existing distributions separately. Do not assume a Git history rewrite recalls already shared material.

## Before making an edition public
1. Review the proposed MIT software licence and separate DATA-RIGHTS.md.
2. Verify original artwork credits, year and authorised documentation photo (not bundled).
3. Confirm every accession's actual permissions in the private archive. Existing display/design flags alone do not prove consent.
4. Test Chrome, Safari, touch interactions, extraction, downloadable thumbnails, exports and withdrawal on the intended HTTPS host. Check console errors and every navigation route. Adobe import and OS sharing need actual software/device validation.
5. Confirm that the correct edition is published; no participant data in the Git repository. Recheck official platform rules. 

GitHub guidance: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site ; https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository ; https://docs.github.com/en/site-policy/acceptable-use-policies/github-sexually-obscene-content .

## Connect the canonical website to the external archive

After preparing a reviewed exhibition folder, run `node tools/connect-exhibition.cjs --reviewed /absolute/path/to/exhibition` from the code repository. Deploy that exhibition folder to the existing Cloudflare Pages project. The tool generates a JSON manifest and narrowly scoped CORS headers; no upload occurs. The public GitHub site loads this manifest and reads images with anonymous CORS. Local code previews remain synthetic. If the remote archive fails validation or cannot be reached, the live site reports an error rather than substituting fixtures. Keep old deployments and withdrawn files under review.
