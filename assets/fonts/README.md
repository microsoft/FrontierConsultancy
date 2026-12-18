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

From the repo clone, run:

```powershell
powershell -ExecutionPolicy Bypass -File .\assets\fonts\get-fonts.ps1
```

The script does three things:
1. Downloads the font files and their licences.
2. Points any page still using Google Fonts to `fonts.css`.
3. Reports any Google Fonts reference that remains.

It is safe to run again.

## Rule for new pages

Do not add `fonts.googleapis.com`, `fonts.gstatic.com` or any other external font, script or stylesheet URL. Put the file in the repo instead.

**Note on the CAIP deck:** `caip/presentation/index.html` inlines the demo pages into `srcdoc` iframes. The inlined copies use the deck's own relative path (`../../assets/fonts/fonts.css`). If the demos are re-inlined with `build-demos.py`, check that this path is kept.
