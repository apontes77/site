import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Alexandre Pontes de Queiroz — Senior Software Engineer<\/title>/i);
  assert.match(html, /<h1>Alexandre<br\/><em>Pontes<\/em> de Queiroz<\/h1>/);
  assert.match(html, /Senior Software Engineer specializing in distributed systems/);
  assert.match(html, /src="\/site\/alexandre-portrait\.jpeg"/);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/ap-queiroz"/);
  assert.doesNotMatch(html, /codex-preview/i);
  assert.doesNotMatch(html, /loading skeleton|react-loading-skeleton/i);
});

test("keeps both hosting targets aligned with the portfolio", async () => {
  const [page, layout, packageJson, pagesHtml] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../github-pages/index.html", import.meta.url), "utf8"),
  ]);

  assert.match(page, /import\.meta\.env\.BASE_URL/);
  assert.match(page, /apq-language/);
  assert.match(layout, /Alexandre Pontes de Queiroz — Senior Software Engineer/);
  assert.match(packageJson, /"build:pages": "vite build --config vite\.pages\.config\.ts"/);
  assert.match(packageJson, /"test:pages": "npm run build:pages/);
  assert.match(pagesHtml, /https:\/\/apontes77\.github\.io\/site\//);
  assert.match(pagesHtml, /<script type="module" src="\/main\.tsx"><\/script>/);
});
