# THE APT FILES — five-season static website

Created by **@MrR0B07_CEO** & **@101jah**.

A classic action-comic reader for forty cybersecurity story episodes across five seasons, cross-referenced to MITRE ATT&CK and MITRE D3FEND.

## Files
- `index.html` — page structure and metadata
- `premiere.html`, `premiere.css`, `premiere.js` — launch page with the trailer (shots and captions are the `SHOTS` list)
- `styles.css` — responsive 1990s comic-book visual system
- `season-data.js` — series metadata, cast, ATT&CK technique names, sources, and Season One
- `seasons/season-02.js` … `seasons/season-05.js` — Seasons Two to Five
- `seasons/intel.js` — technical readouts: telemetry, hunts, D3FEND mappings, simulated logs, and head positions for bubbles
- `assets/lettering.js` — places captions and speech bubbles over the art
- `assets/covers/` — episode covers (`001.webp`) and season banners (`s1.webp`)
- `assets/panels/` — illustrated story panels, named `<episode>-<scene>.webp` (800×520)
- `assets/comic-panels.js` — vector fallback, used only if a panel image is missing (DOM APIs only)
- `app.js` — local reader, season tabs, episode search, page navigation, cast, and notes
- `assets/season-one-cover.webp` — hero cover artwork
- `assets/og-cover.png` — 1200×630 social preview of the cover
- `assets/favicon.svg` — favicon
- `_headers` — HTTP security headers for compatible static hosts
- `SECURITY.md` — security design and deployment notes

## Run locally
Open `index.html` in a modern browser. No build process or package installation is needed.

## Publish
Upload the site files (not the hidden `.git` folder) to a static host such as Netlify, Cloudflare Pages, GitHub Pages, or an equivalent static host. For Netlify or Cloudflare Pages, the included `_headers` file is intended to configure response headers. For GitHub Pages or another host that does not support `_headers`, configure equivalent headers through a supported proxy/CDN or hosting service.

Use HTTPS in production. Read `SECURITY.md` before publishing.

## Editing episodes
Each season lives in its own file. Season One is in `season-data.js`; Seasons Two to Five are in `seasons/`. Every episode must keep four `pages` entries of exactly two scenes; the reader shows those eight scenes one per page. Each scene includes a title, setting, `panel` key, caption, dialogue, ATT&CK technique IDs, and a defender field note.

- `panel` is one of `soc`, `server`, `phish`, `cloud`, `ics`, `ransom`, `bank`, `boardroom`.
- `mood` is one of `red`, `gold`, `blue`, `violet`.
- `techniques` holds ATT&CK IDs only (for example `T1566.002`). Names come from the `attack` catalogue, and links are built from the ID, so names and links cannot drift apart. Add a name to the catalogue before using a new ID.
- Scene `number` runs 1 to 8 within each episode.

All five seasons use illustrated panels. For a new season, add its 64 files to `assets/panels/` and head positions to `faces` in `seasons/intel.js`, then add the season number to `ILLUSTRATED_SEASONS` in `app.js`. The artwork was generated locally with FLUX.2 Klein 4B (Apache 2.0) and shows original fictional characters.

The app uses DOM creation and `textContent` for display. Do not replace this with `innerHTML` or add untrusted HTML content.

## Social sharing
After deployment, update the `og:image` metadata in `index.html` to the absolute HTTPS URL of `assets/og-cover.png` on your public domain. Social platforms generally need an absolute image URL to build a reliable preview.
