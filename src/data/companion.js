// Heimarmene's interactive FAQ. Edit this file to change the questions.
//
// Answers are built from the same data files the pages use (profile.js,
// projects.js, writing.js, awards.js), so a figure or title cannot drift
// away from what the site itself says. Only the wording around them is
// written here. Heimarmene speaks as a guide to the site, in the third person.
//
// Each question:
//   id        unique, lower-case kebab-case
//   group     one of GROUPS below
//   question  the text on the button, and the visitor's side of the exchange
//   related   up to three ids offered as follow-ups after the answer
//   answer()  returns { text, links }. `text` supports Markdown. Each link is
//             { label, to } for a page on this site (a #section is fine) or
//             { label, href } for an external address.

import { profile } from "./profile";
import { projects, getBigFeaturedProject } from "./projects";
import { writing, getBigFeaturedWriting } from "./writing";
import { testScores, technicalStack } from "./awards";
import { TAGS_BY_ID } from "./writing-taxonomy";

export const GROUPS = [
  { id: "about", label: "About Renee" },
  { id: "work", label: "Projects" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
  { id: "heimarmene", label: "About Heimarmene and the Site" },
];

const firstName = profile.namePreferred.split(" ")[0];

// The first `count` sentences of a paragraph, so a long summary stays readable.
function lead(text, count) {
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g);
  if (!sentences) return text;
  return sentences.slice(0, count).join("").trim();
}

const projectBySlug = (slug) => projects.find((p) => p.slug === slug);

export const COMPANION_QUESTIONS = [
  {
    id: "about-page",
    group: "about",
    question: "What can I find on the About page?",
    related: ["about-focus", "about-study", "about-tests"],
    answer: () => ({
      text: "The About page brings together Renee's background, education, test scores, experience, awards, and technical stack.",
      links: [{ label: "Explore the About page", to: "/about" }],
    }),
  },
  {
    id: "about-focus",
    group: "about",
    question: `What does ${firstName} work on?`,
    related: ["work-start", "about-study", "contact-how"],
    answer: () => ({
      text: `**Role:** ${profile.roleSummary.split(" | ").join(", ")}.\n\n**Core areas:** ${profile.coreDomains.join(", ")}.`,
      links: [{ label: "Read the About page", to: "/about" }],
    }),
  },
  {
    id: "about-study",
    group: "about",
    question: `Where does ${firstName} study?`,
    related: ["about-tests", "about-tools", "writing-start"],
    answer: () => {
      const current = profile.education[0];
      return {
        text: `**${current.institution}** — ${current.degree} (${current.dateLabel}).\n\n${current.description}`,
        links: [{ label: "See education", to: "/about#education" }],
      };
    },
  },
  {
    id: "about-tests",
    group: "about",
    question: "What test scores are listed?",
    related: ["about-study", "about-tools", "contact-how"],
    answer: () => ({
      text: testScores
        .map((t) => `- **${t.name}:** ${t.value.toFixed(t.decimals)} out of ${t.max.toFixed(t.decimals)} (${t.date})`)
        .join("\n"),
      links: [{ label: "See the section breakdown", to: "/about#test-scores" }],
    }),
  },
  {
    id: "about-tools",
    group: "about",
    question: "Which tools are used day to day?",
    related: ["work-start", "work-all", "about-focus"],
    answer: () => ({
      text: `**Daily tools:** ${technicalStack.daily.join(", ")}.`,
      links: [{ label: "See the full stack", to: "/about#stack" }],
    }),
  },
  {
    id: "work-page",
    group: "work",
    question: "What is the Work page about?",
    related: ["work-start", "work-cherenkov", "work-all"],
    answer: () => ({
      text: `The Work page presents ${projects.length} project${projects.length === 1 ? "" : "s"} as summaries and case studies. You can filter them by domain, type, framework, language, or tool.`,
      links: [{ label: "Browse the Work page", to: "/work" }],
    }),
  },
  {
    id: "work-start",
    group: "work",
    question: "Which project should I look at first?",
    related: ["work-cherenkov", "work-astro", "work-all"],
    answer: () => {
      const big = getBigFeaturedProject();
      return {
        text: `**${big.title}**\n\n**Role:** ${big.role}\n\n${lead(big.summary, 1)}`,
        links: [{ label: "Open the case study", to: `/work/${big.slug}` }],
      };
    },
  },
  {
    id: "work-cherenkov",
    group: "work",
    question: "What is Project Cherenkov?",
    related: ["work-astro", "work-start", "work-all"],
    answer: () => {
      const p = projectBySlug("project-cherenkov");
      return { text: p.summary, links: [{ label: "Open the case study", to: `/work/${p.slug}` }] };
    },
  },
  {
    id: "work-astro",
    group: "work",
    question: "Which project uses astronomical data?",
    related: ["work-cherenkov", "work-start", "about-tools"],
    answer: () => {
      const p = projectBySlug("astronomical-multi-catalog-identifier-matcher");
      return { text: lead(p.summary, 3), links: [{ label: "Open the case study", to: `/work/${p.slug}` }] };
    },
  },
  {
    id: "work-all",
    group: "work",
    question: "How many projects are there?",
    related: ["work-start", "work-cherenkov", "about-tools"],
    answer: () => {
      const featured = projects.filter((p) => p.featured).length;
      return {
        text: `There are **${projects.length} projects**, including ${featured} featured. Filter them by domain, type, framework, language, or tool.`,
        links: [{ label: "Browse all projects", to: "/work" }],
      };
    },
  },
  {
    id: "writing-page",
    group: "writing",
    question: "What is the Writing page about?",
    related: ["writing-about", "writing-start", "work-page"],
    answer: () => ({
      text: "The Writing page brings together *Academic Writing*, *Creative Writing*, and *Personal Notes*. Essays and stories have their own pages; notes appear in full on the Writing page.",
      links: [{ label: "Browse the Writing page", to: "/writing" }],
    }),
  },
  {
    id: "writing-about",
    group: "writing",
    question: `What does ${firstName} write about?`,
    related: ["writing-start", "work-start", "contact-how"],
    answer: () => {
      const subjects = [
        ...new Set(writing.flatMap((w) => w.tags?.subject ?? []).map((id) => TAGS_BY_ID.get(id)?.label).filter(Boolean)),
      ].map((s) => s.toLowerCase());
      const list = subjects.length > 1 ? `${subjects.slice(0, -1).join(", ")} and ${subjects.at(-1)}` : subjects.join("");
      return {
        text: `The Writing collection has **${writing.length} entries**, covering ${list}. Essays and stories have their own pages, while personal notes appear in full on the Writing page.`,
        links: [{ label: "Browse the writing", to: "/writing" }],
      };
    },
  },
  {
    id: "writing-start",
    group: "writing",
    question: "Which essay should I read first?",
    related: ["writing-about", "work-start", "contact-how"],
    answer: () => {
      const big = getBigFeaturedWriting();
      return {
        text: `The featured essay is **“${big.title}”** (${big.wordCount} words).`,
        links: [{ label: "Read the essay", to: `/writing/${big.slug}` }],
      };
    },
  },
  {
    id: "contact-page",
    group: "contact",
    question: "What is the Contact page about?",
    related: ["contact-how", "contact-elsewhere", "about-page"],
    answer: () => ({
      text: "The Contact page has ways to reach Renee for professional inquiries or casual conversation, along with a message form.",
      links: [{ label: "Open the Contact page", to: "/contact" }],
    }),
  },
  {
    id: "contact-how",
    group: "contact",
    question: `How can I get in touch with ${firstName}?`,
    related: ["contact-elsewhere", "work-start", "writing-about"],
    answer: () => ({
      text: `**Email:** ${profile.contact.email}\n\nThe Contact page also has a message form.`,
      links: [
        { label: "Open the Contact page", to: "/contact" },
        { label: "Send an email", href: `mailto:${profile.contact.email}` },
      ],
    }),
  },
  {
    id: "contact-elsewhere",
    group: "contact",
    question: "Where can I find Renee's work online?",
    related: ["contact-how", "work-start", "about-tools"],
    answer: () => ({
      text: "Renee's code is on GitHub, data-analysis work is on Kaggle, and her professional profile is on LinkedIn.",
      links: [
        { label: "GitHub", href: profile.contact.github.url },
        { label: "Kaggle", href: profile.contact.kaggle.url },
        { label: "LinkedIn", href: profile.contact.linkedin },
      ],
    }),
  },
  {
    id: "heimarmene-what",
    group: "heimarmene",
    question: "What are you, Heimarmene?",
    related: ["heimarmene-reference", "about-focus", "contact-how"],
    answer: () => ({
      text: "I’m Heimarmene (she/her), this portfolio’s draggable guide. I answer prewritten questions about Renee and the site, including her projects, writing, and ways to get in touch.",
      links: [
        { label: "Explore the About page", to: "/about" },
        { label: "Browse the projects", to: "/work" },
      ],
    }),
  },
  {
    id: "heimarmene-reference",
    group: "heimarmene",
    question: "What is Heimarmene named after?",
    related: ["heimarmene-what", "about-tools", "contact-how"],
    answer: () => ({
      text: "In *Genshin Impact*, Heimarmene is the predetermined fate of Teyvat imposed by the Heavenly Principles. Renee gave me this name because I can only provide prewritten answers.",
      links: [
        { label: "Genshin Impact Wiki — Fate", href: "https://genshin-impact.fandom.com/wiki/Fate" },
      ],
    }),
  },
  {
    id: "heimarmene-source",
    group: "heimarmene",
    question: "Where is the source code?",
    related: ["contact-elsewhere", "heimarmene-what", "about-tools"],
    answer: () => ({
      text: "The source code for this portfolio is on GitHub. For a clean starter with placeholder content instead of this site's personal material, use the separate portfolio template repository.",
      links: [
        { label: "This portfolio's source code", href: "https://github.com/Akirenaki/Akirenaki.github.io" },
        { label: "Clean portfolio template", href: "https://github.com/Akirenaki/portfolio-template" },
      ],
    }),
  },
  {
    id: "heimarmene-license",
    group: "heimarmene",
    question: "What does this site's licence let me reuse?",
    related: ["heimarmene-source", "heimarmene-what", "contact-elsewhere"],
    answer: () => ({
      text: "**Free to reuse (MIT licence):**\n\n- Components, layout, styling, and colour palette as written in code.\n- Scripts and build configuration.\n- Keep the copyright and MIT notice with any copy.\n\n**All rights reserved:** essays and notes, work and project write-ups, About text, the CV, profile details, photographs, logo, and credential images. Please do not copy, republish, or redistribute these without permission.\n\nFor a clean starting point, use the separate portfolio template repository. Brief quotation with credit is fine where the law allows it. See the full licence notice in the repository.",
      links: [
        {
          label: "Portfolio template (placeholder content)",
          href: "https://github.com/Akirenaki/portfolio-template",
        },
        {
          label: "Read the full licence notice",
          href: "https://github.com/Akirenaki/Akirenaki.github.io/blob/main/CONTENT-NOTICE.md",
        },
      ],
    }),
  },
];

export const QUESTIONS_BY_ID = new Map(COMPANION_QUESTIONS.map((q) => [q.id, q]));
