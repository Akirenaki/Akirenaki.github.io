// Each piece on /writing and /writing/<slug> is generated from one entry here,
// the same way projects.js drives /work. This file is also imported by plain
// Node (react-router.config.js for the prerender list, scripts/build-sitemap.mjs
// for the sitemap), so imports from this folder need the explicit ".js" ending.
//
// ALL SITE TEXT IS ENGLISH: summaries, labels, notes. That holds even for a piece
// whose full text is in another language; `language` states the language of the
// full text and nothing else here is translated or quoted from it. The one
// exception is a title the author has chosen to keep in the piece's own language
// (the Indonesian "Tanggapan Terhadap ..." and "Cerita Tanpa Judul"). The
// documents themselves are never edited by this site.
//
// Fields
//   slug         URL segment (/writing/<slug>); unique
//   title        English title, unless the author keeps the piece's own-language title
//   section      "academic" | "creative"; each entry belongs to exactly one.
//                Genre and Theme tags are creative-only; Subject, Topic and
//                Character tags are academic-only (see writing-taxonomy.js).
//                A section with no entries is not rendered.
//   type         the form of writing within its section, e.g. "Essay", "Research"
//                or "Short story". Personal notes have their own section.
//   status       "finished" | "ongoing", or null when not yet recorded. Only
//                "ongoing" is labelled (an "Ongoing" label on cards and on the
//                entry page); a finished or unrecorded piece shows no status.
//   featured     true = also listed under "Featured writing" on Home
//   priority     optional; with `featured`, takes the large first slot on Home,
//                exactly as for projects
//   highlight    optional; one line of recognition shown on cards and the entry page
//   firstWritten first-written date as YYYY-MM or YYYY-MM-DD. Use the month
//                precision when the exact day is not known. Use the Google
//                Docs creation date when available, otherwise the first-added
//                commit. The index can be ordered by this date ("First created").
//   wordCount    integer for the body of the piece: headings included; the
//                title, tab names, the reference list and URLs in it excluded.
//                Counted from the supplied document as whitespace-separated
//                tokens containing a letter or digit (the Indonesian text for
//                an Indonesian piece). Recount after any substantial edit.
//   language     language of the full text: "English" | "Indonesian"
//   summary      English, three to five sentences, stating the actual argument
//   tags         ids from writing-taxonomy.js, filed under the group keys defined
//                there: { subject, topic, characterFictional, characterReal }.
//                Shown on the entry page, deliberately not on the index.
//   pdf          { path, lastEdited }. The downloadable PDF. path is a site path
//                under /academic-writing/ or /creative-writing/, according to the
//                entry's section. For an essay with a Markdown file, scripts/build-pdfs.mjs
//                generates that PDF at build time (nothing to commit); an entry with no
//                Markdown file needs its PDF committed under the matching public folder.
//                path may be null when the original document is offered instead. lastEdited
//                is ISO 8601 with the +07:00 (WIB) offset and tracks edits to the essay
//                text, not metadata such as its highlight. In practice this is the
//                date the file was last committed to the repository, not the moment
//                the content itself was last changed; the site says so in a tooltip.
//   docxPath     optional path to the original DOCX under public/
//
// The full text is normally src/writing/<section folder>/<slug>.md
// (src/writing/academic-writing/ or src/writing/creative-writing/, by `section`; see
// lib/writing-source.js), rendered on the entry page (see lib/essay-text.js).
// For documents with formatting that Markdown cannot preserve (cover pages, tables, page
// numbering), skip the Markdown file, commit the PDF under the matching public folder and set
// pdf.path. The entry page then embeds that PDF on devices that can show one inline, and
// shows a notice with a download button on the rest (components/DocumentBody.jsx,
// lib/pdf-embed.js). docxPath and googleDocUrl are still offered alongside as buttons.
// Markdown wordCount values are checked by scripts/check-writing.mjs.
//   otherVersions  [{ label, language, url, embedUrl?, note }]. Versions not shown
//                above (translations, alternative drafts). A version without a
//                `url` is not rendered, so a missing link never shows as a dead
//                one. embedUrl is a Google Docs "Publish to web" link; when set,
//                the live text is embedded and labelled as the current text.
//   googleDocUrl  https link to the piece as a Google Doc, or null. When set, the
//                entry page offers a link to the online copy.
//                When null the section is not rendered (no dead links).
//   sources      four or five key references, plain text. Omitted from the page
//                when empty.
//   rights       one-line notice shown on the entry page. The default matches
//                the site-wide rule in CONTENT-NOTICE.md (writing is all rights
//                reserved). Change it only if a different licence is
//                deliberately chosen for that piece.
//   readFirst    optional lock requirements: arrays named questions, writings,
//                work, about, and/or sites. See lib/content-locks.js.
//
// The writing index orders by newest `pdf.lastEdited` by default ("Content last
// edited"), or by newest `firstWritten` ("First created"), or alphabetically by
// title. Previous/next links on an entry page follow this array's order within
// each section.

import { FACETS, GROUP_KEYS, TAGS_BY_ID } from "./writing-taxonomy.js";

export const SECTIONS = {
  academic: {
    label: "Academic Writing",
    decorativeName: "Nous Temple",
    emblem: "key-of-nous",
    description: "Academic essays, research and analysis, and other academic writing.",
  },
  creative: {
    label: "Creative Writing",
    decorativeName: "Land of the Dreams",
    emblem: "halo-of-dream",
    description: "Short stories, poems, and other imaginative writing.",
  },
};
export const NOTES_SECTION = {
  key: "notes",
  label: "Personal Notes",
  decorativeName: "Eden of Blessed Insight",
  emblem: "quill-of-insight",
  description: "Insight that come to mind, which I think are worth sharing and preserving.",
};

export const STATUSES = {
  finished: "Finished",
  ongoing: "Ongoing",
};

// BCP 47 codes for schema.org's inLanguage.
export const LANGUAGE_CODES = {
  English: "en",
  Indonesian: "id",
};

export const writing = [
  {
    slug: "self-surpassing-il-dottore",
    title: "Can the Pursuit of Power Constitute Self-Surpassing? A Nietzschean Reading of Il Dottore",
    section: "academic",
    type: "Essay",
    status: "finished",
    featured: false,
    priority: false,
    firstWritten: "2026-10-10",
    wordCount: 514,
    language: "English",
    summary:
      "Nietzsche's Zarathustra treats the will to truth as a form of will to power, and describes life as something that continually surpasses itself, even turning against its own creations. The essay asks whether Dottore's pursuit of knowledge changes who he is, or only makes him more ruthless in serving the same aim. It tests that question against three episodes: his erasure of his own Segments, his claimed calm towards setbacks, and his acceptance of the end of his final experiment. In each it finds a shift in priorities without clear proof that his understanding of himself has changed. The conclusion is that surpassing oneself need not mean abandoning an aim, but that it stays unresolved whether the aim has changed Dottore or has absorbed even the prospect of failure.",
    tags: {
      subject: ["philosophy"],
      topic: ["self-surpassing"],
      characterFictional: ["il-dottore", "zarathustra"], 
      characterReal: ["nietzsche"],
    },
    pdf: { path: "/academic-writing/self-surpassing-il-dottore.pdf", lastEdited: "2026-10-20T00:18:44+07:00" },
    otherVersions: [],
    googleDocUrl: "https://docs.google.com/document/d/1qHWl1sN_JsuE7DShMLS1vEAlYCR2y7oR056npxRXBRY/edit?usp=sharing",
    sources: [
      "Friedrich Nietzsche, Thus Spake Zarathustra, Part II, ‘Self-Surpassing’, translated by Thomas Common (Project Gutenberg, eBook no. 1998)",
      "HoYoverse, ‘Where Our Space and Time Intersect’, Genshin Impact, Version Luna IV",
      "HoYoverse, ‘Truth Amongst the Pages of Purana’, Genshin Impact, Version Luna VII",
      "HoYoverse, ‘Where the Boat of Consciousness Lies’, Genshin Impact, Version 3.2",
    ],
    rights: "© Renee Astraea. All rights reserved",
  },
  {
    slug: "gender-analysis-middle-way",
    title: "Gender Analysis using the Lens of the Middle Way",
    section: "academic",
    type: "Essay",
    status: "finished",
    featured: true,
    priority: false,
    firstWritten: "2026-07-17",
    wordCount: 586,
    language: "English",
    summary:
      "A search for a single necessary and sufficient criterion of gender assumes that gender has an intrinsic nature such a criterion could capture. Using the Madhyamaka arguments from emptiness and dependent origination, the essay argues that every candidate criterion (chromosomes, anatomy, hormones, social role, self-identification) depends on further conditions and concepts, so none can be an ultimate foundation. Because dependence and intrinsic essence exclude each other, gender has no essence. Gender categories nonetheless remain valid and useful as conventions in law, medicine and everyday life. The position is therefore neither essentialism nor nihilism: gender tracks real patterns, but is a conventional designation rather than an intrinsically existing thing.",
    tags: {
      subject: ["philosophy", "sociology"],
      topic: ["dependent-origination", "madhyamaka-buddhism", "emptiness", "gender"],
      characterFictional: [],
      characterReal: [],
    },
    pdf: { path: "/academic-writing/gender-analysis-middle-way.pdf", lastEdited: "2026-07-26T18:51:12+07:00" },
    otherVersions: [],
    googleDocUrl: "https://docs.google.com/document/d/1vZzpQCYP4Pf7bGEqacgNBI1Z3k7A5ZqZMwfuJf_-_nI/edit?usp=sharing",
    // The supplied document has no reference list, so there is nothing to show yet.
    sources: [],
    rights: "© Renee Astraea. All rights reserved",
  },
  {
    slug: "quran-barrier-between-two-seas",
    title: "Analysing Scientific Miracles in the Qur’an: A Barrier Between Two Seas",
    section: "academic",
    type: "Essay",
    status: "finished",
    featured: false,
    priority: false,
    firstWritten: "2026-08-06",
    wordCount: 2363,
    language: "English",
    summary:
      "Fresh and salt water really can stratify, but a real phenomenon is not a prediction. This essay asks whether the “two seas” verses (Qur’an 55:19–20 and 25:53) are specific and non-obvious enough to count as scientific foreknowledge, and finds that the modern reading supplies most of the detail itself. It tests the claim against what ancient observers could see for themselves, against classical exegesis such as Ibn Kathir’s geographical reading of the separation, and against the meaning of barzakh, which is far broader than “halocline”. It concludes that the verses can reasonably be read as theological description of the natural world that is compatible with oceanography without predicting it.",
    tags: {
      subject: ["religious-studies", "philosophy", "oceanography"],
      topic: [
        "scientific-miracle-claims",
        "falsifiability",
        "underdetermination",
        "confirmation-bias",
        "quranic-exegesis",
        "estuarine-circulation",
        "barzakh",
      ],
      characterFictional: [],
      characterReal: ["ibn-kathir", "pliny-the-elder"],
    },
    pdf: { path: "/academic-writing/quran-barrier-between-two-seas.pdf", lastEdited: "2026-10-20T00:22:36+07:00" },
    otherVersions: [],
    googleDocUrl: "https://docs.google.com/document/d/1ogOESmXupjeYzunMsS6iAylaFLQGwHfcPnSUIqPyV3s/edit?usp=sharing",
    sources: [
      "Qur’an 55:19–20 and 25:53, on the two seas and the barzakh",
      "NOAA Ocean Service, on estuaries",
      "Pliny the Elder, Natural History, on the Bosphorus currents",
      "Ibn Kathir, tafsir of 55:19",
    ],
    rights: "© Renee Astraea. All rights reserved",
  },
  {
    slug: "artificial-consciousness-nature-of-mind",
    title: "Artificial Consciousness and the Nature of the Mind",
    section: "academic",
    type: "Essay",
    status: "finished",
    featured: false,
    priority: false,
    highlight: "Scholar's Laureate — 50% partial scholarship for an essay in the Philosophy category of the Immerse Education Essay Competition",
    firstWritten: "2025-11-26",
    wordCount: 539,
    language: "English",
    summary:
      "If an artificial system could suffer, denying it moral consideration solely because it lacks a biological brain would be a moral failure, not merely a technical judgement. The essay asks whether that exclusion reflects a principled theory of mind or only the limits of current explanation. Surveying functionalism, biological naturalism and emergentism, it argues that none gives principled grounds for treating a biological substrate as metaphysically necessary rather than merely sufficient, given what we currently know. Because the uncertainty is real and the moral risk is asymmetric, it concludes that restraint is safer than dismissal, and that denying artificial consciousness reflects epistemic caution rather than philosophical necessity.",
    tags: {
      subject: ["philosophy", "ethics"],
      topic: [
        "consciousness",
        "artificial-intelligence",
        "functionalism",
        "biological-naturalism",
        "emergentism",
        "integrated-information-theory",
        "zombie-argument",
        "moral-status",
        "hard-problem-of-consciousness",
      ],
      characterFictional: [],
      characterReal: ["putnam", "chalmers", "dennett", "searle", "kim", "tononi", "koch", "bentham"],
    },
    pdf: { path: "/academic-writing/artificial-consciousness-nature-of-mind.pdf", lastEdited: "2026-10-20T00:37:26+07:00" },
    otherVersions: [],
    googleDocUrl: "https://docs.google.com/document/d/1DHRelYJpTI59vQfC_IhLoOCGT2rbiB3navop-PFjpIw/edit?usp=sharing",
    sources: [
      "H. Putnam, Mind, Language and Reality (1975)",
      "D. J. Chalmers, The Conscious Mind: In Search of a Fundamental Theory (1996)",
      "J. R. Searle, ‘Minds, Brains, and Programs’ (1980)",
      "G. Tononi and C. Koch, ‘Consciousness: Here, There and Everywhere?’ (2015)",
      "B. Milinkovic and J. Aru, ‘On Biological and Artificial Consciousness: A Case for Biological Computationalism’ (2026)",
    ],
    rights: "© Renee Astraea. All rights reserved",
  },
  {
    slug: "response-seven-heavens-universe-of-angels",
    title: "Tanggapan Terhadap “Rahasia 7 Lapis Langit & Semesta Malaikat”",
    section: "academic",
    type: "Essay",
    status: "finished",
    featured: true,
    priority: false,
    firstWritten: "2026-04-18",
    wordCount: 1067, // Indonesian text, after the redactions became "Anda"; excludes the title, the source line and the closing reading list
    language: "Indonesian",
    summary:
      "This essay responds to a presentation that tries to reconcile Islamic cosmology with science, linking the seven heavens, the angels and the Isra’ Mi’raj to the Fermi paradox and the Kardashev scale. It argues that the case rests on a category error (applying a scale for physical civilisations to metaphysical beings), on equivocation over words such as energy and dimension, and on an argument from ignorance. It adds that the central claims are unfalsifiable and that the reading of the number seven is inconsistent. It closes by suggesting the presentation answers a sincere wish to hold faith and reason together, but does so at the cost of both.",
    tags: {
      subject: ["philosophy", "religious-studies"],
      topic: ["fermi-paradox", "kardashev-scale", "falsifiability", "scientific-miracle-claims", "kardashev-scale"],
      characterFictional: [],
      characterReal: ["karl-marx"],
    },
    pdf: { path: "/academic-writing/response-seven-heavens-universe-of-angels.pdf", lastEdited: "2026-10-20T00:27:34+07:00" },
    otherVersions: [],
    googleDocUrl: 'https://docs.google.com/document/d/13gl4IWrYuKGjJxRLMHAtM5eb5-O1INSBP-TUfWEV7yY/edit?usp=sharing',
    sources: [],
    rights: "© Renee Astraea. All rights reserved",
  },
  {
    slug: "politik-kambing-hitam-krisis-akuntabilitas",
    title: "The Politics of Scapegoating and the Accountability Crisis in Indonesia",
    section: "academic",
    type: "Essay",
    status: "finished",
    featured: true,
    priority: true,
    firstWritten: "2026-11-19",
    wordCount: 710, // Indonesian text; excludes the title and the reference list
    language: "Indonesian",
    summary:
      "Indonesia faces corruption, forest fires, air pollution and shrinking civil liberties, yet public debate keeps returning to the morality and existence of LGBTQ people. The essay reads this through scapegoating, comparing it with the anti-Chinese violence of May 1998, when official rhetoric and the redirection of public anger harmed a minority with little political protection. It points to Presidential Regulation 111 of 2025, which lists the spread of LGBTQ culture as a nonmilitary threat, and to the 2026 harassment of LGBTQ students and persecution of trans women in Bogor. It does not claim that every anti-LGBTQ campaign is a deliberate distraction, and it acknowledges that the 1998 comparison has limits. Its argument is that, whatever the intent, scapegoating works politically by directing anger at the powerless and narrowing scrutiny of those who hold power, and that ignorance does not remove responsibility for violence.",
    tags: {
      subject: ["political-science", "sociology"],
      topic: ["scapegoating", "accountability", "lgbtq-rights", "may-1998-riots"],
      characterFictional: [],
      characterReal: [],
    },
    pdf: { path: "/academic-writing/politik-kambing-hitam-krisis-akuntabilitas.pdf", lastEdited: "2026-11-19T21:20:55+07:00" },
    otherVersions: [],
    googleDocUrl: "https://docs.google.com/document/d/1NXOH2HXHl6ukCqRDYlSAeStmexEfzcCspH4FoU067Qg/edit?usp=sharing",
    sources: [
      "Human Rights Watch, ‘Indonesia Alert: Economic Crisis Leads to Scapegoating of Ethnic Chinese’ (1998)",
      "S. R. Panggabean and B. Smith, ‘Explaining anti-Chinese riots in late 20th century Indonesia’, World Development 39(2) (2011)",
      "Komnas Perempuan, ‘Kekerasan seksual massal Mei 1998 adalah fakta resmi negara’ (2026)",
      "Human Rights Watch, ‘Indonesia: Surge in abuse against LGBT students’ (2026)",
      "Komnas Perempuan, ‘Mendesak penghentian persekusi dan penegakan hukum atas kekerasan terhadap transpuan’ (2026)",
    ],
    rights: "© Renee Astraea. All rights reserved",
  },
  {
    slug: "fishcom-optimalisasi-limbah-ikan-kompos-organik",
    title: "FISHCOM: Optimalisasi Limbah Ikan sebagai Bahan Baku Kompos Organik untuk Pertanian Berkelanjutan pada Lahan Basa",
    section: "academic",
    type: "Research",
    status: "finished",
    featured: true,
    priority: false,
    firstWritten: "2026-03-01",
    wordCount: 6504,
    language: "Indonesian",
    summary:
      "This experimental study examines whether fish viscera from the Pantai Baron fish auction site in Gunungkidul can be fermented into liquid organic fertiliser. Over 14 days, it tracks the product’s acidity and physical characteristics, then assesses its suitability as an environmentally friendly way to manage fishery waste. The paper concludes that the resulting fertiliser has characteristics that support its use as an organic fertiliser and could contribute to more sustainable agriculture.",
    tags: {
      subject: ["agriculture", "environmental-science"],
      topic: ["fish-waste", "liquid-organic-fertilizer", "sustainable-agriculture", "waste-management"],
      characterFictional: [],
      characterReal: [],
    },
    pdf: { path: "/academic-writing/fishcom-optimalisasi-limbah-ikan-kompos-organik.pdf", lastEdited: "2026-12-09T20:38:27+07:00" },
    docxPath: "/academic-writing/fishcom-optimalisasi-limbah-ikan-kompos-organik.docx",
    googleDocUrl: "https://docs.google.com/document/d/1R0dAcxLPMbcEnnX94fn_tGCD5EA6XCZ5N7tAJ9ujUc0/edit?usp=sharing",
    otherVersions: [],
    sources: [],
    rights: "© Renee Astraea. All rights reserved",
  },
  {
    slug: "cerita-tanpa-judul",
    title: "Cerita Tanpa Judul",
    section: "creative",
    type: "Short story",
    status: "ongoing",
    featured: true,
    priority: false,
    firstWritten: "2025-12-12",
    wordCount: 1210, // Indonesian text; excludes the title
    language: "Indonesian",
    summary:
      "In the land of Ekleipsis, a church burns heretics in the name of its god, and Neikos, a student of Natural Philosophy, sees nothing worth questioning in it at first. A page that slips out of Professor Skemma's lecture notes suggests that the sky does not behave as doctrine says, and that the god's light may be something other than divine; this causes a torrent of doubt to stir within Neikos' mind. Neikos, Skemma and two fellow students decide how far to push that knowledge, and what each of them is willing to risk. The story is told in retrospect, and asks what freedom is worth when truth, restraint and silence each fail to protect anyone.",
    tags: {
      genre: ["philosophical-science-fantasy", "social-science-fiction", "dystopian-science-fiction", "dark-fantasy"],
      theme: [
        "theme-ambiguity-of-freedom",
        "theme-cost-of-inaction",
        "theme-institutional-power-and-violence",
        "theme-faith-versus-reason",
        "theme-guilt-and-responsibility",
      ],
    },
    // pdf.lastEdited stands in for the commit date: set it to the real one when this is committed.
    pdf: { path: "/creative-writing/cerita-tanpa-judul.pdf", lastEdited: "2026-12-06T12:00:00+07:00" },
    otherVersions: [],
    googleDocUrl: "https://docs.google.com/document/d/1IvrucgJN8r4nBDFZwTPUBVOnKeleRKmvkzirZ9Gv3OI/edit?usp=sharing",
    sources: [],
    rights: "© Renee Astraea. All rights reserved",
  },
];

// ---- ordering and Home, mirroring projects.js ------------------------------

export const featuredWriting = writing.filter((w) => w.featured);

export function getBigFeaturedWriting(featuredList = featuredWriting) {
  if (!featuredList || featuredList.length === 0) return null;
  const priorityEntry = featuredList.find((w) => w.priority);
  return priorityEntry || featuredList[0];
}

export function getOrderedFeaturedWriting(featuredList = featuredWriting) {
  const big = getBigFeaturedWriting(featuredList);
  if (!big) return featuredList;
  return [big, ...featuredList.filter((w) => w.slug !== big.slug)];
}

export const entriesInSection = (sectionKey) => writing.filter((w) => w.section === sectionKey);

// ---- display helpers (deterministic: same output at prerender and in the browser) ----

export const formatWordCount = (n) => `${new Intl.NumberFormat("en-GB").format(n)} words`;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// "2026-10-17T14:30:00+07:00" -> "17 October 2026, 14:30 WIB". Parsed from the
// string rather than through Intl, so no time-zone conversion can creep in.
export function formatLastEdited(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso);
  if (!m) return iso;
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}, ${m[4]}:${m[5]} WIB`;
}

export function formatFirstWritten(date) {
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(date);
  if (!m) return date;
  const day = m[3] ? `${Number(m[3])} ` : "";
  return `${day}${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}

// The small facts line used on cards and on the entry page. Status appears only
// while a piece is ongoing; a finished piece (or one with no recorded status) shows none.
export function entryMeta(entry) {
  return [
    entry.status === "ongoing" ? STATUSES.ongoing : null,
    entry.type,
    `First written: ${formatFirstWritten(entry.firstWritten)}`,
    `Full text: ${entry.language}`,
    formatWordCount(entry.wordCount),
  ].filter(Boolean);
}

// ---- build-time validation ------------------------------------------------
// Runs whenever this module is loaded (build, prerender list, sitemap), so a
// mistake in an entry stops the build with a message instead of shipping.

(function validateWriting() {
  const slugs = new Set();
  for (const w of writing) {
    const where = `writing.js: "${w.slug}"`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(w.slug)) throw new Error(`${where}: slug must be lower-case kebab-case`);
    if (slugs.has(w.slug)) throw new Error(`${where}: duplicate slug`);
    slugs.add(w.slug);
    if (!SECTIONS[w.section]) throw new Error(`${where}: section must be one of ${Object.keys(SECTIONS).join(", ")}`);
    if (typeof w.type !== "string" || !w.type.trim()) throw new Error(`${where}: type is required`);
    if (w.status !== null && !STATUSES[w.status]) throw new Error(`${where}: status must be finished, ongoing or null`);
    if (!LANGUAGE_CODES[w.language]) throw new Error(`${where}: language must be one of ${Object.keys(LANGUAGE_CODES).join(", ")}`);
    if (!/^\d{4}-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?$/.test(w.firstWritten ?? "")) {
      throw new Error(`${where}: firstWritten must be YYYY-MM or YYYY-MM-DD`);
    }
    if (!Number.isInteger(w.wordCount) || w.wordCount <= 0) throw new Error(`${where}: wordCount must be a positive integer`);
    if (!w.summary?.trim()) throw new Error(`${where}: summary is required`);
    const expectedPdfPath = `/${w.section}-writing/${w.slug}.pdf`;
    if (w.pdf?.path !== null && w.pdf?.path !== expectedPdfPath) throw new Error(`${where}: pdf.path must be ${expectedPdfPath} or null`);
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+07:00$/.test(w.pdf?.lastEdited ?? "")) {
      throw new Error(`${where}: pdf.lastEdited must be ISO 8601 with the +07:00 offset`);
    }
    if (!w.pdf?.path && !w.docxPath && !w.googleDocUrl) throw new Error(`${where}: a PDF, DOCX or Google Docs copy is required`);
    const expectedDocxPath = `/${w.section}-writing/${w.slug}.docx`;
    if (w.docxPath && w.docxPath !== expectedDocxPath) {
      throw new Error(`${where}: docxPath must be ${expectedDocxPath}`);
    }
    for (const key of Object.keys(w.tags ?? {})) {
      if (!GROUP_KEYS.includes(key)) throw new Error(`${where}: unknown tag group "${key}"`);
    }
    for (const key of GROUP_KEYS) {
      for (const id of w.tags?.[key] ?? []) {
        const tag = TAGS_BY_ID.get(id);
        if (!tag) throw new Error(`${where}: tag "${id}" is not defined in writing-taxonomy.js`);
        if (tag.group !== key) throw new Error(`${where}: tag "${id}" belongs under "${tag.group}", not "${key}"`);
        const facet = FACETS.find((f) => f.key === tag.facet);
        if (!facet.categories.includes(w.section)) throw new Error(`${where}: tag "${id}" belongs to a facet unavailable to ${w.section} writing`);
      }
    }
    if (w.googleDocUrl !== null && w.googleDocUrl !== undefined && !/^https:\/\/(docs|drive)\.google\.com\//.test(w.googleDocUrl)) {
      throw new Error(`${where}: googleDocUrl must be an https://docs.google.com/ (or drive.google.com) link, or null`);
    }
    for (const v of w.otherVersions ?? []) {
      if (!v.label || !v.language || !v.note) throw new Error(`${where}: each otherVersions item needs label, language and note`);
      if (v.url !== null && !/^https:\/\//.test(v.url ?? "")) throw new Error(`${where}: otherVersions url must be https:// or null`);
      if (v.embedUrl && !/^https:\/\//.test(v.embedUrl)) throw new Error(`${where}: embedUrl must be https://`);
    }
  }
  // FACETS is referenced so an empty/broken taxonomy import fails here, not later.
  if (!FACETS.length) throw new Error("writing.js: taxonomy has no facets");
})();

// Tag ids an entry carries within one facet (the union of the facet's groups),
// so "any character" matches fictional and real alike.
export const tagIdsInFacet = (entry, facet) => facet.groups.flatMap((g) => entry.tags[g.key] ?? []);
