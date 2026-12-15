// Turns the page fragment (the version published as a claude.ai Artifact) into a full HTML page for public/.
// Usage: node scripts/build-page.mjs path/to/fragment.html
import { readFileSync, writeFileSync } from "node:fs";
const src = process.argv[2];
if (!src) throw new Error("Give the path of the page fragment.");
const body = readFileSync(src, "utf8").replace(/<meta name="claude:[^"]*"[^>]*>\n?/g, "");
const page = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${body}
</html>
`;
writeFileSync(new URL("../public/index.html", import.meta.url), page);
console.log("public/index.html written,", page.length, "bytes");
