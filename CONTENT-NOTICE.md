# Licence and content notice

Copyright © 2026 Renee Astraea (Raden Bagus Narendra Tsaqiif Aryasuta Maldini).

This repository mixes two kinds of material, and they are licensed differently.
The split follows what the material *is*, not which page it appears on: the same
page of the website contains both.

## 1. Source code: MIT licence (free to reuse)

The website's source code is licensed under the MIT licence in [`LICENSE`](LICENSE).
You may copy, modify and reuse it, including the layout, components, styling,
colour palette as implemented in the code, scripts and build configuration, as
long as you keep the copyright and licence notice with your copy.

This covers:

- `src/components/`, `src/lib/`, `src/utils/`, `src/pages/`, `src/routes.js`,
  `src/root.jsx` and `src/index.css`
- `scripts/`, `.github/`, and the configuration files in the repository root
  (`package.json`, `vite.config.js`, `react-router.config.js`, and similar)
- `template-content/`, the placeholder data, sample essays and notice that
  `scripts/build-template.mjs` uses to generate the template (see below)
- the structure, field names and logic of the files in `src/data/`, such as
  `writing-taxonomy.js` and `writing-emblems.js`, which hold no personal content

## 2. Content: all rights reserved

Everything below is © Renee Astraea (Raden Bagus Narendra Tsaqiif Aryasuta Maldini), all rights reserved. It is **not** covered
by the MIT licence, even though it sits in this repository and ships with the
code. Do not copy, republish, translate, adapt or redistribute it without
written permission.

- **Writing:** every essay, research paper, short story, personal note, and other relevant forms of writing in the writing page, including the Markdown sources in
  `src/writing/`, the generated text and PDF files, and the metadata in
  `src/data/writing.js`
- **Work:** project descriptions, case studies and write-ups in
  `src/data/projects.js`
- **About, profile and contact information:** `src/data/profile.js` and
  `src/data/experience.js`
- **CV:** `src/data/cv.js`, `src/data/awards.js` and the `/print` page's content
- **Written text of the Heimarmene companion and the
  Past Reverie questions:** `src/data/companion.js`
  and `src/data/past-reverie.js`. The code that displays them is MIT; the words
  are not.
- **Images and media:** everything in `assets-src/` and `public/`, including the
  portrait, logo, Open Graph image, project images and the credential images

Certificates, awards and logos belonging to other organisations remain the
property of their issuers and are shown here only to document my own record.

## 3. Third-party material

Fonts, icon paths, npm dependencies and other third-party material keep their
own licences. For example, the Simple Icons path data is CC0, and the bundled
fonts carry their own licence files. Nothing in this notice changes those terms.

## Using this repository as a template

If you fork this repository, replace everything listed in section 2 with your
own material before publishing. Your copy of the code is yours to use under MIT;
the content is not part of that grant.

A separate [portfolio template repository](https://github.com/Akirenaki/portfolio-template),
containing the code and placeholder content only, is generated from this
[source repository](https://github.com/Akirenaki/Akirenaki.github.io) by
`npm run template`. Use the template if you want a clean starting point. This
repository is not meant to be used as a GitHub template, because doing so would
copy the content listed in section 2.

## Quotation and permissions

Brief quotation with credit is fine where the law allows it. For anything
beyond that, or for any other reuse of the content, ask first through the
Contact page of the website or the GitHub repository.
