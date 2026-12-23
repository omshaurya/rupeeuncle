import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { PassThrough } from "node:stream";
import { renderToPipeableStream, renderToStaticMarkup } from "react-dom/server";
import { Resvg } from "@resvg/resvg-js";
import { page, head, paths, previewCard, previewPath, SITE } from "../.ssr/prerender.js";

// Fetch the font with the page, so text doesn't move when it arrives. The second file holds ₹.
const preloads = (await readdir("dist/assets")).filter(name => /^figtree-latin.*\.woff2$/.test(name))
  .map(name => `<link rel="preload" href="/assets/${name}" as="font" type="font/woff2" crossorigin />`).join("\n    ");
const shell = (await readFile("dist/index.html", "utf8")).replace("</title>", () => `</title>\n    ${preloads}`);

// Wait for lazy route modules before writing HTML, so crawlers see the whole page.
function render(element) {
  return new Promise((resolve, reject) => {
    let html = "";
    const stream = new PassThrough();
    stream.setEncoding("utf8");
    stream.on("data", chunk => { html += chunk; });
    stream.on("end", () => resolve(html));
    stream.on("error", reject);
    const { pipe } = renderToPipeableStream(element, {
      onAllReady() { pipe(stream); },
      onError: reject,
    });
  });
}

const font = {
  fontFiles: ["src/assets/pdf/Figtree-Regular.ttf", "src/assets/pdf/Figtree-Bold.ttf"],
  loadSystemFonts: false,
  defaultFontFamily: "Figtree",
};
const widths = new Map();
/** Width of a line of bold text, as the image renderer itself draws it. */
function measure(text, size) {
  if (!widths.has(text)) {
    const safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const box = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="6000" height="200"><text y="100" font-family="Figtree" font-weight="700" font-size="100">${safe}</text></svg>`, { font }).getBBox();
    widths.set(text, box.width / 100);
  }
  return widths.get(text) * size;
}

/** Draws the image that WhatsApp, X, LinkedIn and others show when a page is shared. */
async function writePreview(path, title) {
  const { svg, variables } = previewCard({ path, title, measure });
  const source = renderToStaticMarkup(svg).replace(/var\((--[\w-]+)\)/g, (_, name) => variables[name]);
  const file = "dist" + previewPath(path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, new Resvg(source, { font }).render().asPng());
}

const urls = new Map(); // path to the date it was published, where it has one
const links = new Set();
const titles = new Set();
for (const path of [...paths, "/404"]) {
  let seo;
  const body = await render(page(path, props => { seo = props; }));
  if (!seo || !body.includes("<h1") || !seo.description || titles.has(seo.title)) {
    throw new Error("Missing content or duplicate title at " + path);
  }
  titles.add(seo.title);
  if (!seo.noindex) {
    if (path !== seo.canonicalPath) throw new Error("Canonical mismatch at " + path);
    urls.set(path, seo.published?.slice(0, 10));
    // The page heading, which is shorter than the search title.
    const heading = body.match(/<h1[^>]*>(.*?)<\/h1>/s)[1].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;/g, "’").replace(/&quot;/g, '"').trim();
    if (path !== "/") await writePreview(path, heading);
  }
  for (const [, href] of body.matchAll(/<a [^>]*?href="(\/[^"?#]*)/g)) links.add(href);
  const file = "dist" + (path === "/" ? "/index" : path) + ".html";
  const html = shell.replace("<title>RupeeUncle</title>", () => renderToStaticMarkup(head(seo)))
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${body}</div>`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
for (const href of links) {
  if (!paths.includes(href)) throw new Error("Broken internal link: " + href);
}
for (const path of urls.keys()) {
  if (!links.has(path)) throw new Error("No internal links to " + path);
}

await writeFile("dist/robots.txt", `User-agent: *
Allow: /
Sitemap: ${SITE}/sitemap.xml
`);
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Array.from(urls, ([path, date]) => `  <url><loc>${SITE}${path}</loc>${date ? `<lastmod>${date}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`);
console.log(`Rendered ${paths.length} public pages and a 404. Checked ${links.size} internal destinations. Sitemap has ${urls.size} URLs.`);
