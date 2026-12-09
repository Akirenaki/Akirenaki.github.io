# Source Assets (`/assets-src`)

This directory is the git-tracked **source of truth** for the site's images. The files here are
**working copies**, kept at about twice the width the site displays them at (the rules are in
`scripts/image-widths.mjs`). Keep the full-resolution originals outside the repository, for example
on Google Drive.

## How Image Processing Works

The build script `scripts/build-images.mjs` (runs automatically on `npm run dev`, `npm run build`, or manually via `npm run images`) converts all images dropped here into optimized WebP and JPG pairs inside `/public/assets`.

Those generated files (everything in `/public/assets` except `fonts/` and its README, plus
`/public/favicon.ico`) are git-ignored and rebuilt on every run. **Commit only what is in this
folder.**

To make a fresh copy of this folder from a folder of full-size originals laid out the same way:
`npm run images:shrink -- <originals-folder> <new-folder>`. It never touches the originals, and it
refuses to write into a folder that already has files. To replace this folder, move the old one out
of the repository first, then run it with `assets-src` as the new folder.

## Where to Place New Images

- **Project Case Study Banner:**  
  `assets-src/projects/<slug>-hero.jpg` (or `.png`)  
  *Example:* `assets-src/projects/astronomical-multi-catalog-identifier-matcher-hero.jpg`

- **Project Card Thumbnail:**  
  `assets-src/projects/<slug>.jpg` (or `.png`)  
  *Example:* `assets-src/projects/astronomical-multi-catalog-identifier-matcher.jpg`

- **Hero Portrait:**  
  `assets-src/portrait.jpg`

- **Navbar Logo:**  
  `assets-src/logo.png` (supplied on a plain white background)  
  The pipeline turns the white into real transparency, crops the empty margin, and writes a square `logo.png` + `logo.webp` with an alpha channel. `Nav.jsx` shows it bare, with a slight CSS tone deepening so the pink holds up on the pale navbar. The browser-tab and home-screen icons (`public/assets/favicon-48.png`, `apple-touch-icon.png`) are generated from this same file, so replacing the logo updates them too.

- **Social Share Card (link previews):**  
  `assets-src/og-image.jpg` (resized to 1200px wide; if you change its aspect ratio, update `og:image:height` in `src/lib/seo.js`)

- **Credentials / Certificates / Awards:**  
  `assets-src/credentials/<category>-<name>.jpg`  
  *Example:* `assets-src/credentials/certification-python.png`

- **Education crests (SVG):**  
  `assets-src/credentials/education-<name>.svg` (square, 186 x 186 viewBox)  
  The two education crests (`education-sma-negeri-1-yogyakarta.svg`, `education-harvardx-cs50x.svg`) are vectors holding the artwork only, with its own background colour filling the square. The picture frame around them is not in the file: it is HTML and CSS (`src/components/PictureFrame.jsx`, styles under `.picture-frame` in `src/index.css`), so it keeps their contrast on the pale page and can be restyled without touching the SVGs. `build-images.mjs` copies `.svg` files across unchanged (no WebP/JPEG pair), and the data file references the `.svg` path directly. Any text in them is outlined, so they do not depend on installed fonts.

- **Experience logos (screenshots) and any other `education-*` / `experience-*` image:**  
  `assets-src/credentials/experience-<name>.png` (or `.jpg`)  
  Drop the screenshot in as it is. `npm run images` (so also `npm run dev` and `npm run build`) first runs `scripts/vectorize-sources.mjs`, which traces flat logos into a small SVG with the same basename, points the `/assets/...` references in `src/` at it, and moves the original into `assets-archive/` (git-ignored, safe to empty). Photos and scans do not trace cleanly, so they stay raster and go through the normal WebP/JPG pipeline. Run `npm run images:vectorize -- --dry-run` to preview. An `.svg` that already exists beside a raster of the same name (such as the hand-edited crests) is never overwritten.

> Note: `<slug>` matches the `slug` property of your project in `src/data/projects.js`.
