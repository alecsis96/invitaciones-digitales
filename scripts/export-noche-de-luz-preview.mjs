
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import postcss from "postcss";
import ts from "typescript";

// Build the protected SHER close with SHER_NOCHE_DE_LUZ_EXPORT enabled before exporting.
// The approved HTML is input only. This script writes an independent Vercel Preview artifact.
const [originalPath, buildDir, outputDir] = process.argv.slice(2);
if (!originalPath || !buildDir || !outputDir) {
  throw new Error("Usage: node scripts/export-noche-de-luz-preview.mjs <approved.html> <next-build> <vercel-output>");
}

const sha256 = (data, encoding = "hex") => createHash("sha256").update(data).digest(encoding);
const original = readFileSync(originalPath);
const approvedHash = "59c7e7f6b5d8816710fbba4faa1e71ff301f7672b17bd97e847e54f8a443735d";
if (sha256(original) !== approvedHash) throw new Error("Approved HTML fingerprint changed");

const closingId = "inst-nav-01-commercial-demo";
const closingPage = readFileSync(join(buildDir, "server/app/plantillas/institucionales/noche-de-luz/cierre.html"), "utf8");
const wrapperClass = closingPage.match(/<div class="([^"]+)" data-sher-template-demo="">/)?.[1];
const closing = closingPage.match(new RegExp("<aside\\b[^>]*\\bid=\"" + closingId + "\"[^>]*>[\\s\\S]*?</aside>"))?.[0];
if (!wrapperClass || !closing?.includes("https://wa.me/") || !/https:\/\/wa\.me\/\d+\?text=/.test(closing)) {
  throw new Error("The shared closing with the preview CTA was not rendered");
}

const closingClasses = new Set([wrapperClass, ...[...closing.matchAll(/\bclass="([^"]+)"/g)].flatMap(([, value]) => value.split(/\s+/))]);
const sharesClasses = (selector) => [...selector.matchAll(/\.([\w-]+)/g)].some(([, name]) => closingClasses.has(name));
const tokens = new Set(["--sher-ivory", "--sher-charcoal", "--sher-rose-gold", "--font-editorial", "--font-sans"]);
const selectors = [...closingPage.matchAll(/href="\/_next\/(static\/css\/[\w.-]+\.css)"/g)];
if (selectors.length === 0) throw new Error("No Next.js stylesheets were found");

const stylesheets = [...new Set(selectors.map(([, path]) => path))]
  .map(path => postcss.parse(readFileSync(join(buildDir, path), "utf8")));
const sharedStyles = postcss.root();
const variables = postcss.rule({ selector: "#" + closingId });
const fontFaces = [];
for (const sheet of stylesheets) {
  sheet.walkRules(rule => {
    if (sharesClasses(rule.selector)) {
      let node = rule.clone();
      for (let parent = rule.parent; parent.type === "atrule"; parent = parent.parent) {
        const wrapper = parent.clone({ nodes: [] });
        wrapper.append(node);
        node = wrapper;
      }
      sharedStyles.append(node);
    }
    rule.walkDecls(declaration => {
      if (tokens.has(declaration.prop)) variables.append(declaration.clone());
    });
  });
  sheet.walkAtRules("font-face", rule => { fontFaces.push(rule); });
}

const declared = new Set(variables.nodes.map(declaration => declaration.prop));
if ([...tokens].some(token => !declared.has(token)) || sharedStyles.nodes.length < 5) {
  throw new Error("Some shared closing styles or SHER tokens were not found");
}
const fonts = ["--font-editorial", "--font-sans"].map(token => variables.nodes
  .find(declaration => declaration.prop === token).value.split(",")[0].replace(/["']/g, "").trim());
for (const fontFace of fontFaces) {
  const family = fontFace.nodes.find(declaration => declaration.prop === "font-family")?.value.replace(/["']/g, "");
  if (fonts.some(font => font === family || font + " Fallback" === family)) {
    sharedStyles.append(fontFace.clone());
  }
}
sharedStyles.append(variables);

const visibilitySource = readFileSync(new URL("../src/lib/sher/observe-demo-controls.ts", import.meta.url), "utf8");
const observer = ts.transpileModule(visibilitySource.replace(/^export /, ""), {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.None },
}).outputText;
const bridge = "<script>(() => {\n" + observer +
  'observeDemoControls(document.getElementById("' + closingId + '"), document.documentElement, "#sound, #effects");\n})();</script>';

// Only the standalone attribution is hidden. The approved goodbye, artwork and scripts remain in the document.
const additionalCss = "#firma-sher{display:none!important}\n" +
  'html[data-demo-commercial-visible="true"] :is(#sound,#effects){visibility:hidden}';
const exportedClosing = '<div class="' + wrapperClass + '" data-sher-template-demo="">' + closing + "</div>";
function insertBeforeOnce(html, marker, content) {
  if (html.indexOf(marker) < 0 || html.indexOf(marker) !== html.lastIndexOf(marker)) {
    throw new Error("Template insertion marker missing or ambiguous: " + marker);
  }
  return html.replace(marker, () => content + marker);
}

const outputCss = sharedStyles.toString() + "\n" + additionalCss;
let html = insertBeforeOnce(original.toString("utf8"), "</head>", '<meta name="robots" content="noindex, nofollow"><style>' + outputCss + "</style>");
html = insertBeforeOnce(html, '</div></main><script type="application/json" id="invite-config">', exportedClosing);
html = insertBeforeOnce(html, "</body>", bridge);

const staticDir = join(outputDir, "static");
mkdirSync(staticDir, { recursive: true });
for (const [, path] of outputCss.matchAll(/\/_next\/(static\/media\/[\w.-]+\.(?:woff2?|ttf))/g)) {
  const dest = join(staticDir, "_next", path);
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(join(buildDir, path), dest);
}
writeFileSync(join(staticDir, "noche-de-luz.demo.html"), html, "utf8");

const scripts = [...html.matchAll(/<script\b([^>]*)>(.*?)<\/script\s*>/gis)]
  .filter(([, attrs]) => !attrs.includes("application/json"))
  .map(([, , source]) => "'sha256-" + sha256(source.replace(/\r\n?/g, "\n"), "base64") + "'");
if (scripts.length !== 4) throw new Error("Unexpected executable script inventory");

writeFileSync(join(outputDir, "config.json"), JSON.stringify({
  version: 3,
  routes: [{
    src: "/(.*)",
    headers: {
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "Cache-Control": "private, no-store",
      "Content-Security-Policy": [
        "default-src 'none'", "script-src " + scripts.join(" "), "style-src 'unsafe-inline'",
        "font-src 'self'", "img-src data:", "media-src data:", "frame-ancestors 'none'",
        "base-uri 'none'", "form-action 'none'",
      ].join("; "),
    },
    continue: true,
  }],
}, null, 2));
console.log("Approved SHA-256:    " + approvedHash);
console.log("Integration SHA-256: " + sha256(html));

