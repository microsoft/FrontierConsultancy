# Self-hosted fonts

The site's pages load their fonts from this folder instead of Google Fonts, so no font request leaves the site. This meets SDL task 82404, "External Web Resources must use an approved source location": fonts must come from the product itself or a Microsoft-operated CDN.

| Font | File | Source (pinned) | Licence |
|---|---|---|---|
| Inter | `inter-latin-wght-normal.woff2` | `@fontsource-variable/inter@5.3.2` | SIL OFL 1.1 (`inter-OFL.txt`) |
| Plus Jakarta Sans | `plus-jakarta-sans-latin-wght-normal.woff2` | `@fontsource-variable/plus-jakarta-sans@5.3.1` | SIL OFL 1.1 (`plus-jakarta-sans-OFL.txt`) |
| JetBrains Mono | `jetbrains-mono-latin-wght-normal.woff2` | `@fontsource-variable/jetbrains-mono@5.3.1` | SIL OFL 1.1 (`jetbrains-mono-OFL.txt`) |

All three are variable fonts: one file covers every weight the pages use. `fonts.css` declares them under the same family names the pages already use, so no page CSS had to change.

## Using it

- **HTML page:** `<link href="<relative path>/assets/fonts/fonts.css" rel="stylesheet">`
- **Stylesheet:** `@import url("<relative path>/assets/fonts/fonts.css");`

Always use a **relative** path. The site runs on GitHub Pages under a sub-path, so a path starting with `/` would break.

## Getting or refreshing the font files

Retrieve the Latin variable WOFF2 files and their licences from the pinned
Fontsource packages listed above. Replace the corresponding files here,
retain their copyright and licence notices, and update the package versions
in this file and the root `NOTICE` when upgrading. Verify that every page and
the CAIP deck's embedded demos still load the local stylesheet. There is no
font refresh script in this repository.

## Rule for new pages

Do not add `fonts.googleapis.com`, `fonts.gstatic.com` or any other external font, script or stylesheet URL. Put the file in the repo instead.

**Note on the CAIP deck:** `caip/presentation/index.html` inlines demo pages into `srcdoc` iframes. Keep the inline copies in sync when editing the demo pages. Their stylesheet URL is relative to the deck (`../../assets/fonts/fonts.css`), not to the standalone demo files.
