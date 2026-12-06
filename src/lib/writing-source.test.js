import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { writing } from "../data/writing.js";
import { sourceFile } from "./writing-source.js";

test("every writing entry has its Markdown in its section's folder", () => {
  for (const w of writing) {
    assert.ok(existsSync(fileURLToPath(new URL(`../../${sourceFile(w)}`, import.meta.url))), `${sourceFile(w)} is missing`);
  }
  assert.equal(sourceFile(writing.find((w) => w.slug === "cerita-tanpa-judul")), "src/writing/creative-writing/cerita-tanpa-judul.md");
});
