import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { robots, sitemap } from "./crawlers";
import { readKey } from "./key";
import { pages } from "./pages";

const output = "dist";
cpSync("public", output, { recursive: true });
// Read at build time: the page shows what the published key says.
const key = readKey(readFileSync("public/security.asc", "utf8"));
// Static HTML: each page must work without JavaScript.
const site = pages(key);
for (const { path, page } of site) {
  const target = join(output, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, `<!doctype html>\n${renderToStaticMarkup(page)}\n`);
}
writeFileSync(join(output, "robots.txt"), robots);
writeFileSync(join(output, "sitemap.xml"), sitemap(site.map(({ url }) => url)));
