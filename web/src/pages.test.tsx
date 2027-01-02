// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: 2026 FantasmaGlad
import { existsSync, readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { readKey } from "./key";
import { LANGUAGES } from "./languages";
import { pages } from "./pages";

const PAGES = pages(readKey(readFileSync("public/security.asc", "utf8")));

it("gives every language, the key and the commands", () => {
  const html = PAGES.map(({ page }) => renderToStaticMarkup(page));
  expect(PAGES.map(({ path }) => path)).toEqual(
    LANGUAGES.map(({ code }) => (code === "en" ? "index.html" : `${code}/index.html`)),
  );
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
    expect(scripts).toEqual([
      '<script src="/copy.js" defer="">',
      '<script type="application/ld+json">',
    ]);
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

it("tells each page its language, its address and the same alternates", () => {
  for (const [index, { code, tag, dir }] of LANGUAGES.entries()) {
    const { page, url } = PAGES[index] ?? { page: null, url: "" };
    const markup = renderToStaticMarkup(page);
    expect(markup).toContain(`<html lang="${tag}" dir="${dir}">`);
    expect(markup).toContain(`<link rel="canonical" href="${url}"/>`);
    const alternates = [
      ...markup.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g),
    ];
    expect(alternates.map(([, language]) => language)).toEqual([
      ...LANGUAGES.map((language) => language.tag),
      "x-default",
    ]);
    expect(alternates.map(([, , href]) => href)).toContain(url);
    expect(alternates.at(-1)?.[2]).toBe(PAGES[0]?.url);
    expect(markup).toContain(`content="${new URL(url).origin}/share/${code}.png"`);
    expect(markup).toContain(`"inLanguage":"${tag}"`);
    expect(dir).toBe(code === "ar" ? "rtl" : "ltr");
    expect(existsSync(`public/share/${code}.png`), code).toBe(true);
    expect(markup.match(/<a href="[^"]*" lang=/g)).toHaveLength(LANGUAGES.length - 1);
  }
});

it("gives the same delays in every language", () => {
  const delays = (markup: string) =>
    [...markup.matchAll(/<dd>([^<]*\b7\b[^<]*)<\/dd>/g)].map(([, said = ""]) => said.match(/\d+/g));
  for (const { page } of PAGES) {
    expect(delays(renderToStaticMarkup(page))).toEqual([["7", "30", "90"]]);
  }
});
