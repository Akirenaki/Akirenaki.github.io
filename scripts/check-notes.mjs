import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseNoteFrontmatter } from "../src/lib/note-frontmatter.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src/writing/personal-notes");
let files;
try { files = (await readdir(root)).filter((name) => name.endsWith(".md")); }
catch (error) { if (error.code === "ENOENT") files = []; else throw error; }
const ids = new Set();
for (const filename of files) {
  const id = filename.slice(0, -3);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error(`src/writing/personal-notes/${filename}: filename must be lower-case kebab-case`);
  if (ids.has(id)) throw new Error(`src/writing/personal-notes/${filename}: duplicate filename`);
  ids.add(id);
  parseNoteFrontmatter(await readFile(path.join(root, filename), "utf8"), filename);
}
console.log(`Checked ${files.length} note${files.length === 1 ? "" : "s"}.`);
