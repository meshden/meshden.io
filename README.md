# meshden.io

The website for [MeshDen](https://meshden.io), a desktop app that makes a
MeshCore companion radio feel like a chat app. Static pages, served by
GitHub Pages from this repo's `main` branch.

- `index.html`, `privacy.html`, `site.css`: the pages. No build step.
- `stats.js`: counts visits and download clicks with PostHog, without cookies, and
  only on meshden.io. `privacy.html` says what it sends: change both together.
- `docs-src/`: the documentation, in Markdown under `src/content/docs/`. Corrections are
  welcome there. `npm install`, then `npm run build` writes the pages to `docs/`:
  commit both.
- `docs/`: the built documentation. Don't edit it by hand.
- `pics/`: close-ups of the app, taken in its demo mode. Everyone in them is made up.
- `fonts/`: Inter and Space Grotesk, under the SIL Open Font License (see the
  licence files there).
- `og.png`: the link preview image.
- `CNAME`: the custom domain.

Cloudflare keeps `site.css` and `stats.js` for up to four hours. When you change
one, raise its `?v=` number in both pages, so visitors get the new one at once.

To preview locally: `python -m http.server` in this folder.

MeshDen is an independent app for MeshCore radios. It isn't made by, or
affiliated with, the MeshCore project.
