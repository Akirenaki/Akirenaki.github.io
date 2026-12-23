// Run before each build: warns when a homepage section features too much.
import { awards, certifications } from "../src/data/awards.js";
import { experience } from "../src/data/experience.js";
import { profile } from "../src/data/profile.js";
import { projects } from "../src/data/projects.js";
import { writing } from "../src/data/writing.js";
import { featuredWarnings, onHome } from "../src/lib/homepage.js";

const warnings = featuredWarnings({
  projects: projects.filter((p) => p.featured),
  writing: writing.filter((w) => w.featured),
  awards: onHome(awards),
  certifications: onHome(certifications),
  experience: onHome(experience),
  education: onHome(profile.education),
});
for (const warning of warnings) {
  console.warn(process.env.GITHUB_ACTIONS ? `::warning::${warning}` : `Warning: ${warning}`);
}
