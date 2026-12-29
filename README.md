# Renee Astraea (Raden Bagus Narendra Tsaqiif Aryasuta Maldini) | Portfolio

This repository contains the personal portfolio and online CV of Renee
Astraea, legally known as Raden Bagus Narendra Tsaqiif Aryasuta Maldini,an aspiring astrophysicist, independent web developer, and human
rights activist. The site presents research-oriented software projects,
technical case studies, essays, credentials, contact links, and a
print-friendly CV.

The application is a statically generated React site. There is no runtime
server or database: structured data is stored in source files under `src/data/`,
Markdown writing lives in `src/writing/`, and the build produces deployable HTML
files and assets under `build/client/`.

Do not mistake this repo for the template created from this repo.
This repository is the source of truth of the clean placeholder-only starter template: https://github.com/Akirenaki/portfolio-template

## Table of contents

1. [Short description](#i-short-description)
2. [Tech stack](#ii-tech-stack)
3. [Pages and features](#iii-pages-and-features)
   - [Home — `/`](#a-home--)
   - [About — `/about`](#b-about--about)
   - [Work — `/work`](#c-work--work)
   - [Writing — `/writing`](#d-writing--writing)
   - [Contact — `/contact`](#e-contact--contact)
   - [Print CV — `/print`](#f-print-cv--print)
   - [Heimarmene, the floating guide](#g-heimarmene-the-floating-guide)
   - [Site search](#h-site-search)
4. [How to run and what to understand](#iv-how-to-run-and-what-to-understand)
   - [Local commands](#local-commands)
   - [Content workflow](#content-workflow)
   - [Build and deployment pipelines](#build-and-deployment-pipelines)
   - [Template repository](#template-repository)
   - [Project structure](#project-structure)
5. [Legal notes](#v-legal-notes)

## I. Short description

The portfolio is designed as both a public introduction and a maintainable
content system:

- The home page is a one-page summary: selected work, awards, writing,
  experience, education, certifications and contact.
- Work pages explain projects through searchable/filterable cards and
  detailed case studies.
- Writing pages provide summaries, taxonomy filters, full essay text, and PDF
  versions.
- The About page collects biography and credentials in one long-form view.
- Contact provides social links and a Formspree-backed message form.
- The print page presents a curated two-page CV, drawn from `src/data/cv.js` and
  the shared profile and project data, as a printable page or browser-generated
  PDF.

## II. Tech stack

### Application

- **React 19** and **React DOM 19** for the UI.
- **React Router 8 framework mode** for route definitions, static
  prerendering, and dynamic project/essay routes.
- **Vite 8** as the build tool.
- **Tailwind CSS 4** for styling, with global rules in
  [`src/index.css`](src/index.css).
- **Marked** for converting trusted, repository-owned Markdown essays into
  HTML at build time.
- **Oxlint** for linting.

### Build and media tooling

- **Sharp** resizes source images and creates WebP/JPEG (or transparent
  PNG/WebP) output pairs.
- **Playwright Chromium** prints prerendered essay pages to tagged A4 PDFs.
- **GitHub Actions** builds and deploys the static output to GitHub Pages.

The project intentionally uses static generation (`ssr: false`). The
production site is a collection of HTML files, not a Node server that must
run after deployment.

## III. Pages and features

### A. Home — `/`

A one-page, curated portfolio. Every section after the hero links to its full
page, and all content comes from `src/data/`.

1. **Hero:** name, pronouns, role summary, tagline, portrait, **Print CV** and
   the “Working across” strip.
2. **Works:** projects with `featured: true`, as panels that stack while
   scrolling on wide screens. A project's `showcase` field replaces its cover
   image with a demonstration from `src/data/showcases.js`: `module-tour`
   (frames driven by scrolling), `resolver-pipeline` (plays once, with pause and
   replay) or `flight-profile` (driven by scrolling). Components are in
   `src/components/showcase/`. With reduced motion, or without JavaScript, each
   one shows a readable finished state.
3. **Awards:** featured awards, in a rotating showcase with a pause
   button.
4. **Writing:** entries with `featured: true`, as a book with two facing pages
   (one on narrow screens). Any number of entries works. Without JavaScript it
   is a plain list.
5. **Tech stack:** the items in `technicalStack.orbit`, then the GitHub panels.
   Each item's distance from the centre is worked out from the projects tagged
   with it (`src/lib/orbit.js`): the sum of scale (flagship 3, standard 2,
   mini 1) × √months (at most 12) × recency (halves each year after a project
   ends), divided by 15 and capped at 1. Nearer items go round faster, 30% of
   them clockwise, and the line to an item below 0.35 is dashed. Without
   JavaScript or with reduced motion it is a list, closest first.
6. **Experience:** featured entries, on a month-marked axis computed from
   their dates.
7. **Education** and test scores, the same components as `/about`.
8. **Certifications:** featured entries.
9. **Contact:** the same component as `/contact`.

`featured` in each data file decides what appears; an award, certification,
role or education entry without it follows `inCV`. Aim for at most three flagged
entries per section; `scripts/check-homepage.mjs` warns at build time above
that.

A certification with `priority: true` is listed first on Home and About, in a
highlighted card.

The constellation Hydra is the homepage's section navigation. At the top of
the page its stars are unconnected, seen from a random viewpoint (new on each
page load); scrolling moves the viewpoint back to Earth's and draws the figure.
Above 850px it then sits in a sidebar; below that, in a sliding window inside
the top bar, with a progress bar. Nine of its stars link to the sections. Star
positions in `src/data/hydra.js` come from d3-celestial (BSD-3-Clause; the
notice is in that file). Distances are in `src/data/hydra-parallaxes.json`, from
Hipparcos, the New Reduction (van Leeuwen 2007, 2007A&A...474..653V).

The GitHub panel is filled at build time by `scripts/fetch-github.mjs`, which
runs before `dev` and `build`. The contribution graph needs `GITHUB_TOKEN` (the
deploy workflow passes it; locally, put it in the git-ignored `.env.local`). The
token never reaches the browser. Without a token only the public “Most Used
Languages” card appears. Figures update when you deploy or restart `dev`.

Animations stop under `prefers-reduced-motion`.

### B. About — `/about`

About is the long-form biography and credentials page. It reads from the
profile, experience, awards, and technical-stack data modules rather than
duplicating those values in JSX.

The page contains:

1. Biography, location, pronouns, and language proficiency.
2. A jump navigation for the long page.
3. Technical stack split into frequently used tools and other experience.
4. Certifications, with optional credential links and images.
5. Education entries, including descriptions and supporting bullets.
6. Test scores, work/leadership experience, awards, and recognition.

Update the corresponding files in `src/data/` when credentials change. The
page also publishes descriptive metadata during prerendering.

### C. Work — `/work`

Work is the project catalogue for software, astronomy, statistics, and
hardware/engineering projects.

1. Each project is defined once in
   [`src/data/projects.js`](src/data/projects.js).
2. A project has a unique `slug`; its card and case study are available at
   `/work/<slug>` without adding a route manually.
3. The visible **Scale** filter distinguishes Flagship, Standard, and Mini
   projects.
4. Supporting filters cover domain, type, framework, language, tool, live demo, and
   repository availability.
5. Options within one filter group use OR logic; different groups use AND
   logic. Active filters appear as removable chips. Filters and a non-default order are kept in the
   address (`/work?framework=react&language=sql`), so a view can be shared.
6. Cards can expose repository, live demo, presentation, and document links.
7. Case studies describe the problem, approach, and impact. A project with
   `inCV: true` needs a `CVRole` and `CVDescription` for the printable CV.

The prerender list reads project slugs from the same data file, so adding a
project does not require maintaining a second route list.

### D. Writing — `/writing`

Writing is a catalogue organized into **Academic writing** and
**Creative writing**. It supports both discovery and reading:

1. Entries are defined in
   [`src/data/writing.js`](src/data/writing.js), with a writing-type label such
   as Essay, Research, or Short story. Full text is usually in
   `src/writing/academic-writing/<slug>.md` or `src/writing/creative-writing/<slug>.md`,
   by the entry's section. Documents whose original formatting matters can
   instead link an original DOCX and its Google Docs version.
2. Each entry has its own prerendered page at `/writing/<slug>`.
3. The list can be filtered by subject, topic, and thinker/character tags
   (academic writing) and by genre and theme (creative writing). Tags within
   one facet use OR logic, while facets use AND logic. Genre is hierarchical:
   a main genre (Fantasy, Science fiction, ...) contains subgenres, choosing a
   main genre matches all of its subgenres, and a lone top level such as
   "Speculative fiction" is left out of the filter while it is the only one in
   use. Tags may carry a `parent` in `writing-taxonomy.js`.
   The index can be ordered by content last edited, first created (the
   `firstWritten` date) or title. Content last edited is the date the file was
   last committed, and a tooltip says so.
4. Filter state is kept in the URL, so a filtered view can be shared.
5. An entry page shows its section and writing type, summary, metadata (including when the essay was first
   written, and an "Ongoing" label while the piece is unfinished; finished
   pieces show no status), taxonomy links, full text, content last-edited time, and
   controls for the available PDF or original DOCX. Metadata-only changes do not update that time.
6. Optional Google Docs links expose the online document in a separate tab.
7. Optional alternative versions and published embeds can be listed from the
   entry data.
8. On sufficiently wide screens, the PDF is embedded in the page; mobile
   visitors are not forced to fetch the embedded document.

The PDF conversion pipeline prints the same prerendered essay page with
Chromium, including print styles, headings, references, source information,
page numbers, accessibility tagging, and bookmarks. In CI, a PDF failure
fails the build so a deployment cannot silently publish incomplete essay
downloads.

### E. Contact — `/contact`

Contact provides several ways to connect and repeats the CV entry point:

1. Social links are rendered from the contact data in `profile.js`.
2. The form collects name, email, and message.
3. Form submissions are sent as JSON to Formspree; no application server or
   email credentials are stored in this repository.
4. The UI shows sending, success, and error states and allows a successful
   visitor to send another message.
5. The page includes the same **Print CV** control used on the home page.

The Formspree form ID is configured in `src/components/ContactSection.jsx`. If the
endpoint changes, update it there and test both success and failure states.

### F. Print CV — `/print`

`/print` is a standalone document view intentionally outside the normal
navigation/footer layout so that it prints cleanly.

It is a curated two-page A4 academic–professional CV, not a dump of every
record on the site. Most of it is read from the shared data files, so it stays
current without a separate edit:

What the CV contains is set on each record where the fact lives. `/print` reads
those records directly, in file order (keep each file newest first, and flagship
projects first). Every record has an `inCV` boolean: `true` prints it, `false`
leaves it off.

- **Projects** (`projects.js`): `inCV`, `CVRole` and `CVDescription` (a list of
  condensed bullets). `CVRole` and `CVDescription` are required once `inCV` is
  true; there is no fallback to `role` or `summary`.
- **Experience** (`experience.js`): `inCV`, `CVTitle` and `CVDescription`
  (required once `inCV` is true). A role with `children` prints as one
  organisation block with its CV roles indented; `CVGroupTitle` on the parent is
  the block heading and `CVOrg` the small line under it.
- **Education** (`profile.js`) and **test scores** (`awards.js`): `inCV` and
  `CVDescription` (bullets under an education entry; a short note after a test
  score; empty for none).
- **Awards** and **certifications** (`awards.js`): `inCV`. An award also needs
  `cv: { title, detail }`, the wording the CV prints. Several certifications can
  be on the CV. Each prints its credential ID (linked to `credentialUrl` when
  both exist), or the URL when there is no ID.

`src/data/cv.js` builds no entries. It holds the display name and profile
paragraph, the grouped skills, and the date and credential formatting.

Section order: Header, Profile, Education & Standardized Tests, Selected
Projects & Research, Teaching, Leadership & Service, Awards & Selected
Credentials, Technical Skills & Languages. Writing and the full certificate list
are deliberately left out and remain on the website. To change what the CV
shows, edit the record where the fact lives (`inCV`, `CVDescription`), or the
profile paragraph and skills in `cv.js`.

The page is styled for A4 output and hides browser-only notices and controls
when printing. Visitors can click **Print / Save as PDF**, choose a printer,
or choose “Save as PDF”. Links from Home and Contact open it in a new tab;
`?auto=1` triggers the print dialog after web fonts are ready. The page has a
`noindex` meta tag because it repeats personal contact and CV information.

### G. Heimarmene, the floating guide

Heimarmene is a small draggable companion that appears on every page inside the
normal layout (so not on `/print`). It is an interactive FAQ, not a chatbot:
nothing is generated, nothing is sent anywhere, and there is no server.

- **Questions tab.** About a dozen pre-written questions in four groups
  (About, Projects, Writing, Contact). Picking one shows the answer, links to
  the relevant page, and up to three related follow-up questions.
- **Settings tab.** Size (small, medium, large), rotation (automatic, 3D,
  flat), screen-wide drift with cosmic lattice and star traces, reset position,
  and hide. Separate sliders adjust Heimarmene's roam speed and the stellar
  background's drift speed. The trace also appears while dragging; the motion
  setting turns off both ambient drift and traces.
- **Hiding.** Hiding Heimarmene (from Settings or the small × on the mascot) is
  remembered on the visitor's device. While hidden, a small button with the
  mascot appears in the footer, beside the email, GitHub and LinkedIn links;
  clicking it brings Heimarmene back.
- **Moving it.** Drag the mascot, or focus it and use the arrow keys (Shift for
  bigger steps). The position is stored as a fraction of the screen, so
  resizing or rotating a phone never leaves it off-screen. On screens under
  640px wide the panel opens as a bottom sheet.
- **Panel sizing.** The panel stays attached to the mascot, so the two edges
  that face away from it (and the corner between them) are the ones to drag;
  the other two stay put, which means releasing a drag never makes the panel
  jump. It cannot shrink below a usable minimum or leave the screen. Each edge
  also works from the keyboard (focus it, arrow keys, Shift for bigger steps);
  double-click an edge or use *Reset panel size* in Settings to restore the
  default. On narrow screens the bottom sheet can be resized vertically by its
  top edge. The size is remembered on that device, and the panel keeps
  following Heimarmene when the mascot is moved. The geometry lives in
  `src/lib/companion-position.js`, with tests run by `npm test`.
- **Motion.** The lattice is rotated in 3D by a small `requestAnimationFrame`
  loop. In *automatic* rotation, if the frame rate stays below about 28 fps for
  two consecutive windows, it drops to a flat CSS-only spin for the rest of the
  tab session. The companion roams across the visible screen; its speed slider
  adjusts a 12-second base cycle from 8 to 24 seconds. A separate slider
  controls the star field's drift rate. It leaves a short-lived trail of
  lattice fragments and sparkles. A one-time prompt introduces its portfolio
  questions. `prefers-reduced-motion` shows one still frame and disables
  ambient roaming.
- **Editing the questions.** All questions and answers live in
  `src/data/companion.js`. Most answers are built from `profile.js`,
  `projects.js`, `writing.js` and `awards.js`, so figures and titles follow the
  rest of the site. Add a question by adding an object to
  `COMPANION_QUESTIONS` with an `id`, `group`, `question`, up to three `related`
  ids, and an `answer()` that returns `{ text, links }`. The text is plain; a
  link is `{ label, to }` for a page on this site or `{ label, href }` for an
  external address.
- **Colours.** The mascot is the Project Cherenkov Neutrino with its colours
  inverted (pink core and lattice, blue shock ring). Its `--mf-*` tokens at the
  end of `src/index.css` are derived from the site palette.
- **Privacy.** Preferences, position, panel dimensions, the one-time intro
  dismissal, and the slow-device fallback stay in the visitor's browser.
  Nothing leaves the device.
- **Printing and static output.** Heimarmene renders nothing until the page has
  loaded in the browser, so the prerendered HTML is identical for everyone, and
  it is hidden in print so it never appears in the essay PDFs made at build time.

### H. Site search

A magnifier button in the navbar (beside the menu button on phones) opens a
search dialog. `/` and Ctrl/Cmd+K open it too; `/` is ignored while typing in a
field. Results are grouped by Work, Writing, Personal notes, About and Pages, with
the group holding the best match first, and are found by title, tags, summary and
full text. Prefixes, typos, case and accents are forgiven.

- **How it works.** `src/lib/search-index.js` builds a
  [MiniSearch](https://lucaong.github.io/minisearch/) index in the browser from
  the same data modules and Markdown files the pages use, so it cannot drift from
  them. Nothing is sent anywhere. The library and the content load only when the
  dialog is first opened (`src/lib/search-sources.js`, a dynamic import), so the
  initial page load is unchanged. `src/components/SearchDialog.jsx` is the
  interface, built on the native `<dialog>` element.
- **Locked content.** An item whose lock is closed appears by title only, marked
  "Sealed"; none of its other text is indexed, so a query cannot probe it. The
  index is rebuilt from the visitor's current lock progress each time the dialog
  opens, so unlocking something takes effect straight away.
- **Never indexed.** Contact details, and everything belonging to Heimarmene
  (the questions, answers and the sealed collection). `src/lib/search-index.test.js`
  fails if the search modules import any of that data or if any of it appears in
  the index.
- **Nothing to configure.** A new project, essay, note, About entry or award is
  searchable as soon as it is added to its data file or `src/writing/` folder.

## IV. How to run and what to understand

### Local commands

Use Node.js 22 (the deployment workflow uses Node 22), then install the
locked dependencies:

```bash
npm ci
npm run dev       # development server with hot reload
npm run lint      # Oxlint
npm test          # unit tests (node:test)
npm run build     # production build, sitemap/checks, and essay PDFs
npm run preview   # preview build/client/
npm run images    # run the image pipeline directly
npm run sitemap   # regenerate public/sitemap.xml
npm run writing   # check writing sources and Markdown word counts
npm run pdfs      # generate PDFs after a production build
```

`npm run build` runs the `prebuild` hook first. PDF generation needs a
Playwright Chromium installation:

```bash
npx playwright install chromium
```

The deployment workflow installs Chromium with system dependencies.

### Content workflow

Routine content changes should normally touch only `src/data/`:

| File | Content |
| --- | --- |
| `src/data/profile.js` | Names, bio, contact links, languages, and education |
| `src/data/projects.js` | Project cards, filters, case studies, and links |
| `src/data/showcases.js` | What each homepage showcase shows; its SVG drawings are in `showcase-figures.js` |
| `src/data/writing.js` | Essay metadata, ordering, PDFs, featured flags, and related versions |
| `src/data/writing-taxonomy.js` | Writing facets and tag definitions |
| `src/data/experience.js` | Experience and leadership entries |
| `src/data/cv.js` | CV profile paragraph, skills and formatting helpers for `/print`, which reads `inCV` / `CVDescription` straight from each record |
| `src/data/awards.js` | Awards, certifications, scores, and technical-stack lists |
| `src/data/error-screen.js` | Wording of the corrupted 404 / error screen, including the editable flavour lines |
| `src/writing/academic-writing/`, `src/writing/creative-writing/` | Markdown source for each writing entry (folder follows its section), with generated text/PDF output |
| `src/writing/personal-notes/` | One Markdown file per personal note |

For a new project, add a unique slug and its data object. For a new writing
entry, add its metadata, writing type, taxonomy IDs, and either a Markdown
source (which produces a PDF) or an original document path. The writing checker
warns about missing document/PDF files and mismatched Markdown word counts;
malformed writing metadata and unknown tags are rejected by the build-time
validation used by the application.

### Build and deployment pipelines

1. **Image pipeline:** `assets-src/` stores working copies of the images,
   sized to about twice the width the site displays them at (the
   full-resolution originals are kept outside the repository).
   `scripts/build-images.mjs` uses Sharp to resize them into
   `public/assets/` and creates WebP plus browser fallback formats. The logo
   is converted from a white background to transparency, and favicons are
   derived from it. `.svg` sources (the education crests) are copied
   across unchanged. Everything in `public/assets/` except `fonts/` and its
   README, plus `public/favicon.ico`, is regenerated on every `dev` and
   `build` and is git-ignored: commit only `assets-src/`. The widths live in
   `scripts/image-widths.mjs`. To make a new `assets-src/` from a folder of
   originals, run `npm run images:shrink -- <originals-folder> assets-src`
   (it refuses to write into a folder that already has files).
2. **Route prerendering:** `react-router.config.js` lists the static pages
   and derives project/essay detail paths from their data arrays.
3. **Sitemap:** `scripts/build-sitemap.mjs` uses the same route sources to
   write `public/sitemap.xml`. `/print` is intentionally excluded because it
   is `noindex`.
   **404 page:** the catch-all route (`src/pages/NotFound.jsx`) is prerendered
   at `/404`, and `scripts/build-404.mjs` copies it to `build/client/404.html`,
   the file GitHub Pages serves for an address that matches no page. It is
   `noindex` and not in the sitemap.
4. **Writing source checks:** `scripts/check-writing.mjs` checks Markdown and
   original document presence, committed fallback PDFs, and recorded word counts.
5. **Essay PDF generation:** `scripts/build-pdfs.mjs` starts a temporary local
   server over `build/client/`, opens each essay with JavaScript disabled, and
   prints the resulting page to `build/client/<academic-writing|creative-writing>/<slug>.pdf`.
6. **Deployment:** `.github/workflows/deploy.yml` runs on pushes to `main` or
   manual dispatch, installs dependencies and Chromium, runs the build, uploads
   `build/client/` as a Pages artifact, and deploys it to
   `https://akirenaki.github.io/`.

The legacy `/Portfolio/` path redirects to the site root via
`public/Portfolio/index.html`, including URLs with a hash fragment.

The site is a GitHub Pages **User Site**, so the base path is `/`. Keep the
base/basename values in `vite.config.js`, `react-router.config.js`, and
`src/lib/seo.js` consistent if the deployment domain changes.

### Template repository

A separate repository with the same code and **placeholder content** is generated
from this one, so other people can reuse the structure without receiving any
personal content. GitHub's template feature cannot exclude files, which is why
this repository is not marked as a template itself.

Use the [portfolio template](https://github.com/Akirenaki/portfolio-template)
for a clean starting point. This repository is the
[source code and template generator](https://github.com/Akirenaki/Akirenaki.github.io).
When changing placeholder content in this repository, edit `template-content/`;
the sync workflow regenerates the separate template repository, so edits made
directly in its clone will be overwritten.

- `npm run template -- --out ../portfolio-template-build` writes the template
  to a folder outside this repository (add `--clean` to empty a non-empty
  folder; a `.git` folder is kept).
- `scripts/build-template.mjs` works from an allowlist of code and configuration,
  replaces the personal data files with those in `template-content/`, applies
  small exact-match edits to code that hard-codes personal details (site address,
  analytics, form id, repository links), and then scans its output for personal
  identifiers. If an edit no longer matches, or an identifier is found, the script
  stops with an error, so a change to those files is noticed instead of leaking.
- The template's GitHub Pages base path is derived from `GITHUB_REPOSITORY`.
  The source repository deploys at `/`, while project repositories deploy under
  `/<repository>/`; local development still uses `/`.
- `.github/workflows/sync-template.yml` runs the script on every push to `main`,
  checks that the generated template installs, passes its tests and builds, and
  pushes it to the template repository as a new commit. History is never copied.
- Setup: create the template repository, set `TEMPLATE_REPO` at the top of the
  workflow, add a write-enabled deploy key to the template repository and store
  its private half here as the `TEMPLATE_DEPLOY_KEY` secret, then tick
  "Template repository" in the template repository's settings.
- When a data file gains a field, add it to the matching file in
  `template-content/` too. A new file in `src/data/` is left out of the template
  until it is listed in `scripts/build-template.mjs`, and the template's build
  then fails, which is the intended warning.

### Project structure

```text
src/
  components/       Shared layout, navigation, search dialog, cards, media, and CV controls
    companion/      Heimarmene: mascot, floating panel, settings hook, footer button
  data/             Single-source content modules
  writing/          Markdown writing source, grouped by section
    academic-writing/ Academic writing
    creative-writing/ Creative writing
    personal-notes/   One Markdown file per personal note
  lib/              SEO, essay rendering, filtering, shared helpers,
                    Heimarmene's geometry, position and settings modules, and
                    the site search (search-index, search-sources, search-kinds)
  pages/            Route-level page components
  routes.js         React Router route table
  root.jsx          Document shell and site-wide metadata
  index.css         Tailwind and global styles
assets-src/         Working copies of images (about 2x display width), not deployed directly
public/             Static files and generated web assets
scripts/             Image, sitemap, essay-check, and PDF build tools
.github/workflows/  GitHub Pages deployment workflow
```

## V. Legal notes

- The website's source code is licensed under the MIT licence (`LICENSE`).
  Writing, project descriptions, profile and CV information, images and other
  personal content are **all rights reserved** and are not covered by that
  licence. `CONTENT-NOTICE.md` lists exactly which files fall on each side;
  the footer tooltip on the site summarises the same split.
- Third-party material (fonts, icon paths, dependencies, and certificates or
  logos issued by other organisations) keeps its own licence or ownership.
- This repository is not meant to be used as a GitHub template: the template
  marker does not change any licence, and anyone who generates a repository
  from it receives every file in the default branch, including the content.
  Use the generated template repository instead (see "Template repository").
- External links (including Formspree, Google Docs, social networks, project
  demos, and repositories) are third-party services. Their availability,
  privacy practices, and terms are outside this repository.
- The contact form sends submitted information to Formspree for processing.
  Avoid submitting sensitive information through it.
- Generated files in `public/assets/`, `public/sitemap.xml`, and
  `build/client/` are build products. Edit their source data or scripts rather
  than hand-editing generated output.
