import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { readKey } from "./key";
import { pages } from "./pages";

const PAGES = pages(readKey(readFileSync("public/security.asc", "utf8")));

it("gives both languages, the key and the commands", () => {
  const html = PAGES.map(({ page }) => renderToStaticMarkup(page));
  expect(PAGES.map(({ path }) => path)).toEqual(["index.html", "fr/index.html"]);
  for (const page of html) {
    expect(page).toContain("A782 AC57 321A 862C 2ED8 F0FB 34F1 5332 E2A0 7A30");
    expect(page).toContain("security/advisories/new");
    expect(page).toContain("gpg --locate-keys security@bonk-os.app");
    expect(page).toContain('href="/site.css"');
    expect(page).not.toContain("<style");
  }
  expect(html[1]).toContain('lang="fr"');
});

it("loads only the optional copy button", () => {
  for (const { page } of PAGES) {
    const scripts = renderToStaticMarkup(page).match(/<script[^>]*>/g) ?? [];
    expect(scripts).toEqual(['<script src="/copy.js" defer="">']);
  }
});

it("states the covered versions, the delays and the full policy", () => {
  const [en, fr] = PAGES.map(({ page }) => renderToStaticMarkup(page));
  for (const page of [en, fr]) {
    expect(page).toContain('href="https://docs.bonk-os.app/docs/SECURITY.html"');
    expect(page).toContain('href="https://catalog.bonk-os.app"');
  }
  expect(en).toContain("latest release");
  expect(en).toContain("within 7 days");
  expect(fr).toContain("dernière version publiée");
  expect(fr).toContain("sous 7 jours");
});
