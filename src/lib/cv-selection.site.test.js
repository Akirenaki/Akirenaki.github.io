// Checks on the author's real records. These name specific entries, so the
// template generator leaves this file out (see SRC_EXCLUDE_FILES in
// scripts/build-template.mjs); the generic checks live in cv-selection.test.js.
import { test } from "node:test";
import assert from "node:assert/strict";
import { getProjectSourceCodes, projects } from "../data/projects.js";
import { awards, certifications } from "../data/awards.js";
import { experience } from "../data/experience.js";
import { profile } from "../data/profile.js";

const allRoles = experience.flatMap((role) => [role, ...(role.children ?? [])]);
const onCV = (list, key = "title") => list.filter((item) => item.inCV).map((item) => item[key]);

test("the CV shows the Silver, OSN-K and HMM ITB awards and hides the Immerse and New Primagama ones", () => {
  assert.deepEqual(onCV(awards, "title").map((title) => title.split(/ [-(]/)[0]), [
    "OSIFOG / BIRST 2026",
    "OSN-K Astronomy",
    "HMM ITB Mechanical Festival",
  ]);
  const hidden = awards.filter((a) => /Scholar's Laureate|Honours List|Primagama/.test(a.title));
  assert.equal(hidden.length, 4);
  assert.ok(hidden.every((a) => a.inCV === false));
});

test("the CV shows several certifications: AI Agent for Data Analysis, Intro to SQL and Python", () => {
  assert.deepEqual(onCV(certifications).sort(), ["AI Agent for Data Analysis", "Intro to SQL", "Python"]);
});

test("the CV shows the mentor, Community Advocacy and Supply Chain roles, and hides the other two", () => {
  assert.deepEqual(onCV(allRoles, "CVTitle"), [
    "Astronomy Olympiad Mentor",
    "Community Advocacy & Liturgical Communications Officer",
    "Supply Chain & Distribution Chief, GIAT 1446 H",
  ]);
  for (const title of ["Competitive Academic Representative", "Master of Ceremonies - GRT 1446 H"]) {
    assert.equal(allRoles.find((role) => role.title === title).inCV, false);
  }
});

test("the POH roles are one group under the school name", () => {
  const poh = experience.find((role) => role.children?.length);
  assert.equal(poh.CVGroupTitle, "Pengurus Oeamat Harian (POH) — School Student Organisation");
  assert.equal(poh.CVOrg, "SMA Negeri 1 Yogyakarta");
});

test("the CV shows the school and leaves out CS50x", () => {
  assert.deepEqual(onCV(profile.education, "institution"), ["SMA Negeri 1 Yogyakarta"]);
});

test("the CV shows the five flagship and standard projects, flagship first", () => {
  assert.deepEqual(onCV(projects, "scale"), ["flagship", "flagship", "standard", "standard", "standard"]);
  assert.ok(projects.filter((p) => p.scale === "mini").every((p) => !p.inCV));
});

test("the merged astronomy AI entry links to both source-code files", () => {
  const project = projects.find((entry) => entry.slug === "astronomy-object-chat-assistant");
  assert.deepEqual(
    getProjectSourceCodes(project).map(({ label }) => label),
    ["Star chatbot", "Exoplanet workflow"],
  );
  assert.equal(
    getProjectSourceCodes(project)[1].url,
    "https://drive.google.com/file/d/1pXv6aLrtb_R9gHJckGTS_TaIc65dmF83/view?usp=sharing",
  );
});
