#!/usr/bin/env node
// Builds the public template version of this site into another folder.
//
//   node scripts/build-template.mjs --out ../portfolio-template-build [--clean]
//
// What it does
//   1. Copies an ALLOWLIST of paths (code, config, fonts). Anything not listed
//      is left behind, so new content never reaches the template by accident.
//   2. Replaces every personal data file with the placeholder version from
//      template-content/ (whole files, or single blocks spliced into the real
//      file so its comments and helper code stay in step with this repository).
//   3. Applies small, exact text substitutions to code files that hard-code
//      personal identifiers (site address, analytics, form id, repository link).
//      A substitution that no longer matches STOPS the build, so a change to
//      those files cannot silently leave personal text in the template.
//   4. Generates neutral placeholder images.
//   5. Scans the result for personal identifiers and fails if any are found.
//
// It only writes files. Committing and pushing are done by
// .github/workflows/sync-template.yml.

import { readFileSync } from "node:fs";
import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = path.join(ROOT, "template-content");

// ---- configuration ---------------------------------------------------------

// Copied as-is. Everything else in the repository is left out.
const COPY_FILES = [
  ".gitignore",
  ".oxlintrc.json",
  "LICENSE",
  "package-lock.json",
  "react-router.config.js",
  "vite.config.js",
];
const COPY_DIRS = ["scripts", "src", ".github/workflows/deploy.yml", "public/assets/fonts", "public/assets/README.md"];

// Within src/, these are never copied. Data files are listed explicitly: a data
// file that is not named here or provided by template-content/ is left out, so
// the template build fails loudly instead of leaking it.
const SRC_EXCLUDE_DIRS = ["src/writing"];
// Tests that name the author's real entries; the generic version stays in the template.
const SRC_EXCLUDE_FILES = ["src/lib/cv-selection.site.test.js"];
const SRC_DATA_COPIED = new Set(["writing-taxonomy.js", "writing-emblems.js", "projects.js", "writing.js", "cv.js", "companion.js", "error-screen.js", "past-reverie.js", "lock-sites.js", "hydra.js", "hydra-parallaxes.json"]);
// Replaced wholesale by template-content/data/<name>.
const WHOLE_FILE_OVERLAYS = ["profile.js", "awards.js", "experience.js", "showcases.js"];

// Scripts that belong to the real site only.
const SCRIPTS_EXCLUDE = new Set(["build-template.mjs"]);

// Identifiers that must not appear anywhere in the output (case-insensitive).
const LEAK_PATTERNS = [
  "akirenaki", "astraea", "maldini", "narendra", "tsaqiif", "aryasuta", "renee",
  "narendramal", "renedepetrichor", "reneeastraea", "renee-astraea", "rene_petrichor",
  "heavychain", "mdekgovb", "346278097", "yogyakarta", "renee.goatcounter",
  // Homepage showcase content belongs to specific projects.
  "taraka", "51 peg", "celestial-sphere", "earth-precession", "starship",
];
// LICENSE keeps the author's copyright line (the MIT licence requires it).
const LEAK_SCAN_SKIP = new Set(["LICENSE"]);
// The template README may credit the original author, but only inside this
// marked block. The block is removed before scanning; the rest of the README is
// still checked, and the markers are ignored in every other file.
const ATTRIBUTION_FILE = "README.md";
const ATTRIBUTION_BLOCK = /<!-- attribution:start -->[\s\S]*?<!-- attribution:end -->/g;

// ---- helpers ---------------------------------------------------------------

function parseArgs(argv) {
  const args = { out: null, clean: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--out") args.out = argv[++i];
    else if (argv[i] === "--clean") args.clean = true;
    else throw new Error(`Unknown argument: ${argv[i]}`);
  }
  return args;
}

const exists = async (p) => stat(p).then(() => true, () => false);
const read = async (rel, base = ROOT) =>
  (await readFile(path.join(base, rel), "utf8")).replace(/\r\n/g, "\n");

async function ensureOutDir(out, clean) {
  const rel = path.relative(ROOT, out);
  if (out === ROOT || (!rel.startsWith("..") && !path.isAbsolute(rel)) || ROOT.startsWith(out + path.sep)) {
    throw new Error(`--out must be a folder outside this repository (got ${out})`);
  }
  if (await exists(out)) {
    const entries = (await readdir(out)).filter((e) => e !== ".git");
    if (entries.length > 0) {
      if (!clean) throw new Error(`${out} is not empty. Pass --clean to empty it (a .git folder is kept).`);
      for (const e of entries) await rm(path.join(out, e), { recursive: true, force: true });
    }
  }
  await mkdir(out, { recursive: true });
}

async function copyInto(out, rel) {
  const from = path.join(ROOT, rel);
  if (!(await exists(from))) throw new Error(`Allowlisted path is missing: ${rel}`);
  const to = path.join(out, rel);
  await mkdir(path.dirname(to), { recursive: true });
  await cp(from, to, {
    recursive: true,
    filter: (src) => {
      const r = path.relative(ROOT, src).split(path.sep).join("/");
      if (SRC_EXCLUDE_DIRS.some((d) => r === d || r.startsWith(d + "/"))) return false;
      if (SRC_EXCLUDE_FILES.includes(r)) return false;
      if (r.startsWith("src/data/") && r !== "src/data") return SRC_DATA_COPIED.has(path.basename(r));
      if (r.startsWith("scripts/") && SCRIPTS_EXCLUDE.has(path.basename(r))) return false;
      return true;
    },
  });
}

// Replaces the value of `const NAME = <literal>;` with `replacement` (itself a
// literal). The literal must end on a line that starts in column 0 with `];` or
// `};`, which is how this repository formats its data blocks.
function spliceBlock(source, name, replacement, where) {
  const m = new RegExp(`^(?:export )?const ${name} = ([\\[{])`, "m").exec(source);
  if (!m) throw new Error(`${where}: cannot find "const ${name} = [ or {"`);
  const closer = m[1] === "[" ? "]" : "}";
  const open = m.index + m[0].length - 1;
  const end = source.indexOf(`\n${closer};`, open);
  if (end === -1) throw new Error(`${where}: cannot find the end of "${name}" (expected a line starting with "${closer};")`);
  if (/\n(?:export )?(?:const|let|function) /.test(source.slice(open, end))) {
    throw new Error(`${where}: "${name}" contains a top-level declaration; refusing to splice`);
  }
  return source.slice(0, open) + replacement.trim() + source.slice(end + 1 + closer.length);
}

function replaceExact(source, find, replacement, where, expected = 1) {
  const count = source.split(find).length - 1;
  if (count !== expected) {
    throw new Error(`${where}: expected ${expected} match(es) for ${JSON.stringify(find.slice(0, 70))}, found ${count}. The source changed; update scripts/build-template.mjs.`);
  }
  return source.split(find).join(replacement);
}

async function edit(out, rel, fn) {
  const file = path.join(out, rel);
  const before = (await readFile(file, "utf8")).replace(/\r\n/g, "\n");
  const after = fn(before, rel);
  await writeFile(file, after);
}

// ---- substitutions in code files ------------------------------------------

const PLACEHOLDER_REPO = "https://github.com/YOUR-USERNAME/YOUR-REPO";

const SUBSTITUTIONS = {
  "src/lib/seo.js": (s, w) => {
    s = replaceExact(s, 'export const SITE_ORIGIN = "https://akirenaki.github.io";', 'export const SITE_ORIGIN = "https://YOUR-USERNAME.github.io"; // TEMPLATE: set your own address', w);
    s = replaceExact(s, 'export const SITE_NAME = "Renee Astraea";', 'export const SITE_NAME = "Your Name"; // TEMPLATE: set your own name', w);
    s = replaceExact(s, 'export const LEGAL_NAME = "Raden Bagus Narendra Tsaqiif Aryasuta Maldini";', 'export const LEGAL_NAME = "Your Full Legal Name"; // TEMPLATE: set your own legal name', w);
    const start = s.indexOf("      alternateName:");
    const end = s.indexOf('    },\n    {\n      "@type": "WebSite"');
    if (start === -1 || end === -1 || end < start) throw new Error(`${w}: cannot find the Person structured data`);
    s = s.slice(0, start) +
`      alternateName: "Your Full Legal Name",
      url: SITE_URL,
      image: \`\${SITE_URL}assets/portrait.jpg\`,
      jobTitle: "Your Job Title",
      description: "A one- or two-sentence description of who you are and what you do.",
      sameAs: [
        // TEMPLATE: your own profile addresses.
        "https://github.com/your-username",
        "https://www.linkedin.com/in/your-profile/",
      ],
` + s.slice(end);
    return s;
  },
  "src/root.jsx": (s, w) => {
    s = replaceExact(s, "let gcLoader = null;", '// TEMPLATE: set to your own GoatCounter endpoint ("https://CODE.goatcounter.com/count") to enable analytics.\nconst GOATCOUNTER_URL = "";\nlet gcLoader = null;', w);
    s = replaceExact(s, "  if (!gcLoader) {", "  if (!GOATCOUNTER_URL) return Promise.resolve();\n  if (!gcLoader) {", w);
    s = replaceExact(s, 's.dataset.goatcounter = "https://renee.goatcounter.com/count";', "s.dataset.goatcounter = GOATCOUNTER_URL;", w);
    s = replaceExact(s, " · Renee Astraea</title>", " · Your Name</title>", w);
    return s;
  },
  "src/components/VisitorCount.jsx": (s, w) => {
    s = replaceExact(s, 'const COUNTER_URL = "https://renee.goatcounter.com/counter/%2F.json";', '// TEMPLATE: set to "https://CODE.goatcounter.com/counter/%2F.json" to show a visit count.\nconst COUNTER_URL = "";', w);
    s = replaceExact(s, "    const controller = new AbortController();\n\n    fetch(COUNTER_URL", "    if (!COUNTER_URL) return undefined;\n    const controller = new AbortController();\n\n    fetch(COUNTER_URL", w);
    return s;
  },
  "src/components/ContactSection.jsx": (s, w) =>
    replaceExact(s, 'const FORMSPREE_FORM_ID = "mdekgovb";', 'const FORMSPREE_FORM_ID = "YOUR_FORMSPREE_FORM_ID"; // TEMPLATE: create a form at formspree.io', w),
  "src/pages/Contact.jsx": (s, w) =>
    replaceExact(s, "Get in touch with Renee Astraea! Email, LinkedIn, GitHub, Kaggle, freeCodeCamp, Instagram, WhatsApp, and HoYoLAB.", "Get in touch: email, social profiles and a contact form.", w),
  "src/pages/Work.jsx": (s, w) => {
    s = replaceExact(s, "Case studies in astronomy software, education, research and modelling, with the questions and decisions behind each project.", "Selected projects, with case studies and technical write-ups.", w);
    s = replaceExact(s, "Project Cherenkov and Taraka Sutra began with questions I met while preparing for OSN Astronomy. Other entries\n          cover a publishing platform, research and engineering projects. Browse by scale or filter by field, format\n          and tools.", "Selected projects, from large flagship builds to quick experiments. Browse by scale or filter by field, format\n          and tools.", w);
    return s;
  },
  "src/pages/Writing.jsx": (s, w) => replaceExact(s, "Academic writing, creative writing and personal notes by Renee Astraea.", "Academic writing, creative writing and personal notes.", w),
  "src/pages/Home.jsx": (s, w) => {
    s = replaceExact(s, "Portfolio of Renee Astraea (Raden Bagus Narendra Tsaqiif Aryasuta Maldini), aspiring astrophysicist and developer. Projects, case studies and CV.", "A portfolio with projects, case studies, writing and a CV.", w);
    s = replaceExact(s, 'href="https://github.com/Akirenaki/Akirenaki.github.io"', `href="${PLACEHOLDER_REPO}"`, w);
    return s;
  },
  "src/pages/WritingEntry.jsx": (s, w) => {
    s = replaceExact(s, "import { articleJsonLd, breadcrumbJsonLd, pageUrl, SITE_URL, buildMeta } from", "import { articleJsonLd, breadcrumbJsonLd, pageUrl, SITE_NAME, SITE_URL, buildMeta } from", w);
    return replaceExact(s, '<span className="hidden print:inline">Renee Astraea · </span>', '<span className="hidden print:inline">{SITE_NAME} · </span>', w);
  },
  // Tests that name the author's real entries are pointed at the placeholder entries instead.
  "src/lib/writing-source.test.js": (s, w) =>
    replaceExact(s, 'sourceFile(writing.find((w) => w.slug === "cerita-tanpa-judul")), "src/writing/creative-writing/cerita-tanpa-judul.md"', 'sourceFile(writing.find((w) => w.slug === "example-short-story")), "src/writing/creative-writing/example-short-story.md"', w),
  "src/lib/writing-filter.test.js": (s, w) => {
    s = replaceExact(s, 'w.slug === "cerita-tanpa-judul");', 'w.slug === "example-short-story");', w);
    s = replaceExact(s, 'filterIdsInFacet(story, facet("genre")).includes("science-fantasy")', 'filterIdsInFacet(story, facet("genre")).includes("fantasy")', w);
    s = replaceExact(s, '  assert.equal(matches(story, select("genre", "science-fiction")), true);\n  assert.equal(matches(story, select("genre", "dystopian-science-fiction")), true);\n', '  assert.equal(matches(story, select("genre", "speculative-fiction")), true);\n  assert.equal(matches(story, select("genre", "fantasy")), true);\n', w);
    s = replaceExact(s, 'assert.deepEqual(top.map((n) => n.tag.id), ["fantasy", "science-fiction", "science-fantasy"]);', 'assert.deepEqual(top.map((n) => n.tag.id), ["fantasy"]);', w);
    s = replaceExact(s, 'assert.deepEqual(top.find((n) => n.tag.id === "science-fiction").children.map((n) => n.tag.id), ["dystopian-science-fiction", "social-science-fiction"]);', 'assert.deepEqual(top.find((n) => n.tag.id === "fantasy").children.map((n) => n.tag.id), []);', w);
    s = replaceExact(s, 'w.slug === "fishcom-optimalisasi-limbah-ikan-kompos-organik");', 'w.slug === "example-academic-essay");', w);
    s = replaceExact(s, 'assert.equal(research.type, "Research");', 'assert.equal(research.type, "Essay");', w);
    return replaceExact(s, 'assert.ok(entryMeta(research).includes("Research"));', 'assert.ok(entryMeta(research).includes("Essay"));', w);
  },
  "src/components/Footer.jsx": (s, w) => replaceExact(s, "https://github.com/Akirenaki/Akirenaki.github.io/blob/main/CONTENT-NOTICE.md", `${PLACEHOLDER_REPO}/blob/main/CONTENT-NOTICE.md`, w),
  "src/components/companion/HeimarmeneCompanion.jsx": (s, w) => replaceExact(s, '"Click and ask me about Renee",', '"Click and ask me about the site owner",', w),
  "src/components/companion/PastReverie.jsx": (s, w) => {
    s = replaceExact(s, "Corrupted by Irontomb! Enter the passphrase to defeat the corruption!.", "Enter the passphrase.", w);
    return replaceExact(s, "Hint: The English Translation of the first two lines of the song Advaita of the Perpetual World from genshin-impact.fandom.com", "Hint: set your own hint in src/components/companion/PastReverie.jsx.", w);
  },
};

// Data blocks spliced into the real files: file -> { constName: block file }.
const BLOCKS = {
  "src/data/projects.js": { projects: "projects.projects.js" },
  "src/data/writing.js": { writing: "writing.writing.js" },
  "src/data/writing-taxonomy.js": { FACETS: "writing-taxonomy.FACETS.js" },
  "src/data/cv.js": {
    cvProfile: "cv.cvProfile.js",
    cvSkills: "cv.cvSkills.js",
  },
  "src/data/companion.js": { GROUPS: "companion.GROUPS.js", COMPANION_QUESTIONS: "companion.COMPANION_QUESTIONS.js" },
  "src/data/error-screen.js": { ERROR_SCREEN: "error-screen.ERROR_SCREEN.js" },
  "src/data/past-reverie.js": { PAST_REVERIE: "past-reverie.PAST_REVERIE.js" },
};

// ---- placeholder images ----------------------------------------------------

async function writePlaceholderImages(out) {
  const { default: sharp } = await import("sharp");
  const dir = path.join(out, "assets-src");
  await mkdir(dir, { recursive: true });
  const portraitSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="800" viewBox="0 0 640 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9dff0"/><stop offset="1" stop-color="#c9b6d9"/></linearGradient></defs><rect width="640" height="800" fill="url(#g)"/><circle cx="320" cy="300" r="110" fill="#fff" fill-opacity="0.75"/><path d="M110 800c0-170 95-260 210-260s210 90 210 260z" fill="#fff" fill-opacity="0.75"/></svg>`;
  await sharp(Buffer.from(portraitSvg)).jpeg({ quality: 85 }).toFile(path.join(dir, "portrait.jpg"));
  const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1408" height="768" viewBox="0 0 1408 768"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2236"/><stop offset="1" stop-color="#5b3f78"/></linearGradient></defs><rect width="1408" height="768" fill="url(#g)"/><circle cx="1050" cy="384" r="190" fill="#fff" fill-opacity="0.12"/><circle cx="1050" cy="384" r="110" fill="#fff" fill-opacity="0.18"/></svg>`;
  await sharp(Buffer.from(ogSvg)).jpeg({ quality: 85 }).toFile(path.join(dir, "og-image.jpg"));
  // The logo is supplied on a plain white background; the image pipeline turns the white into transparency.
  const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" fill="#ffffff"/><circle cx="256" cy="256" r="150" fill="#b23e82"/><circle cx="256" cy="256" r="70" fill="#ffffff"/></svg>`;
  await sharp(Buffer.from(logoSvg)).png().toFile(path.join(dir, "logo.png"));
}

// ---- leak check ------------------------------------------------------------

async function walk(dir, base = dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === "build") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full, base)));
    else out.push(path.relative(base, full).split(path.sep).join("/"));
  }
  return out;
}

async function leakCheck(out) {
  const problems = [];
  for (const rel of await walk(out)) {
    if (LEAK_SCAN_SKIP.has(rel)) continue;
    const buf = await readFile(path.join(out, rel));
    if (buf.includes(0)) continue; // binary
    let text = buf.toString("utf8");
    if (rel === ATTRIBUTION_FILE) text = text.replace(ATTRIBUTION_BLOCK, "");
    text = text.toLowerCase();
    for (const pattern of LEAK_PATTERNS) {
      if (text.includes(pattern)) problems.push(`${rel}: contains "${pattern}"`);
    }
  }
  if (problems.length) throw new Error(`Leak check failed:\n  ${problems.join("\n  ")}`);
}

// ---- main ------------------------------------------------------------------

const args = parseArgs(process.argv.slice(2));
const out = path.resolve(args.out ?? path.join(ROOT, "..", "portfolio-template-build"));

await ensureOutDir(out, args.clean);

for (const rel of COPY_FILES) await copyInto(out, rel);
for (const rel of COPY_DIRS) await copyInto(out, rel);

// Whole-file overlays.
for (const name of WHOLE_FILE_OVERLAYS) {
  await cp(path.join(CONTENT, "data", name), path.join(out, "src/data", name));
}

// Spliced blocks.
for (const [rel, blocks] of Object.entries(BLOCKS)) {
  await edit(out, rel, (source) => {
    for (const [name, blockFile] of Object.entries(blocks)) {
      const replacement = readFileSync(path.join(CONTENT, "blocks", blockFile), "utf8").replace(/\r\n/g, "\n");
      source = spliceBlock(source, name, replacement, rel);
    }
    return source;
  });
}

// Code substitutions.
for (const [rel, fn] of Object.entries(SUBSTITUTIONS)) await edit(out, rel, fn);

// Sample writing, notices and README.
await cp(path.join(CONTENT, "writing"), path.join(out, "src/writing"), { recursive: true });
await cp(path.join(CONTENT, "README.md"), path.join(out, "README.md"));
await cp(path.join(CONTENT, "CONTENT-NOTICE.md"), path.join(out, "CONTENT-NOTICE.md"));
await mkdir(path.join(out, "public"), { recursive: true });
await writeFile(path.join(out, "public/robots.txt"), "User-agent: *\nAllow: /\n\n# TEMPLATE: replace with your own address.\nSitemap: https://YOUR-USERNAME.github.io/sitemap.xml\n");

// package.json without the script that only exists in the source repository.
{
  const pkg = JSON.parse(await read("package.json"));
  delete pkg.scripts.template;
  await writeFile(path.join(out, "package.json"), JSON.stringify(pkg, null, 2) + "\n");
}

await writePlaceholderImages(out);
await leakCheck(out);

console.log(`Template written to ${out}`);
