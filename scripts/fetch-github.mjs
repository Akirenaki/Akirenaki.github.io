// Build-time snapshot of the GitHub contribution graph and languages, written to
// src/data/generated/github.json (git-ignored). The token stays on the build
// machine. Without a token, or if anything fails, the file is removed and the
// homepage hides the panel: stale or sample figures are never shown.
import { mkdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { profile } from "../src/data/profile.js";

const OUT = fileURLToPath(new URL("../src/data/generated/github.json", import.meta.url));
const token = process.env.GITHUB_TOKEN;
const user = profile.contact.github.label;
const LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

async function api(url, init = {}) {
  const res = await fetch(url, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "User-Agent": "portfolio-build", Accept: "application/vnd.github+json" },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`${res.status} from ${new URL(url).pathname}`);
  return res.json();
}

async function contributions() {
  const query = `query($user: String!) { user(login: $user) { contributionsCollection { contributionCalendar {
    totalContributions weeks { contributionDays { date contributionLevel } } } } } }`;
  const body = await api("https://api.github.com/graphql", { method: "POST", body: JSON.stringify({ query, variables: { user } }) });
  const calendar = body.data?.user?.contributionsCollection.contributionCalendar;
  if (!calendar) throw new Error(body.errors?.[0]?.message ?? "no contribution data");
  const days = calendar.weeks.flatMap((week) => week.contributionDays);
  return {
    total: calendar.totalContributions,
    first: days[0].date,
    last: days.at(-1).date,
    weeks: calendar.weeks.map((week) => week.contributionDays.map((day) => LEVELS[day.contributionLevel])),
  };
}

async function languages() {
  const bytes = {};
  for (let page = 1; ; page++) {
    const repos = await api(`https://api.github.com/users/${user}/repos?per_page=100&page=${page}`);
    for (const repo of repos.filter((r) => !r.fork)) {
      for (const [name, size] of Object.entries(await api(repo.languages_url))) bytes[name] = (bytes[name] ?? 0) + size;
    }
    if (repos.length < 100) break;
  }
  const total = Object.values(bytes).reduce((sum, n) => sum + n, 0);
  return Object.entries(bytes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, n]) => ({ name, percent: Math.round((n / total) * 1000) / 10 }));
}

await rm(OUT, { force: true });
if (!token || /^your-/i.test(user)) {
  console.log("GitHub panel: no GITHUB_TOKEN, so the panel is left out of this build.");
} else {
  try {
    const data = { user, ...(await contributions()), languages: await languages() };
    await mkdir(fileURLToPath(new URL(".", `file://${OUT}`)), { recursive: true });
    await writeFile(OUT, JSON.stringify(data));
    console.log(`GitHub panel: ${data.total} contributions, ${data.languages.length} languages.`);
  } catch (error) {
    console.warn(`${process.env.GITHUB_ACTIONS ? "::warning::" : "Warning: "}GitHub panel hidden: ${error.message}`);
  }
}
