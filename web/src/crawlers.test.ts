// SPDX-License-Identifier: MIT
// SPDX-FileCopyrightText: 2026 FantasmaGlad
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { robots, sitemap } from "./crawlers";
import { readKey } from "./key";
import { pages } from "./pages";

it("names a sitemap that lists every language", () => {
  const site = pages(readKey(readFileSync("public/security.asc", "utf8")));
  const xml = sitemap(site.map(({ url }) => url));
  expect(xml).toContain("<loc>https://security.bonk-os.app/</loc>");
  expect(xml).toContain("<loc>https://security.bonk-os.app/fr/</loc>");
  expect(robots).toContain("Sitemap: https://security.bonk-os.app/sitemap.xml\n");
});
