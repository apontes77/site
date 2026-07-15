import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.join(projectRoot, "pages-dist");
const basePath = process.env.VITE_BASE_PATH ?? "/site/";

test("GitHub Pages artifact is a complete static site", () => {
  const indexPath = path.join(outputRoot, "index.html");
  assert.ok(existsSync(indexPath), "pages-dist/index.html must exist");

  const html = readFileSync(indexPath, "utf8");
  assert.match(html, /<div id="root"><\/div>/);
  assert.match(html, new RegExp(`(?:src|href)="${basePath.replaceAll("/", "\\/")}`));

  const localReferences = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((reference) => reference.startsWith(basePath));

  assert.ok(localReferences.length >= 3, "index.html must reference bundled assets");

  for (const reference of localReferences) {
    const relativePath = reference.slice(basePath.length).split(/[?#]/, 1)[0];
    assert.ok(existsSync(path.join(outputRoot, relativePath)), `${reference} must exist in the artifact`);
  }

  assert.ok(existsSync(path.join(outputRoot, "alexandre-portrait.jpeg")));
  assert.ok(existsSync(path.join(outputRoot, "og.png")));
  assert.ok(existsSync(path.join(outputRoot, ".nojekyll")));
});
