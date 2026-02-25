import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";
import JSZip from "jszip";

const PUBLIC_DIR = join(process.cwd(), "..", "webapp", "public");
const BACKEND_PUBLIC = join(process.cwd(), "public");
const HTML_PATH = join(BACKEND_PUBLIC, "pangea-global-website.html");
const OUT_ZIP = join(BACKEND_PUBLIC, "pangea-global-website.zip");

// Images used in the HTML export (src="/xxx")
const IMAGES: Record<string, string> = {
  "/pgi-logo.png": "image/png",
  "/toronto.jpg": "image/jpeg",
  "/nairobi.jpg": "image/jpeg",
  "/lagos.jpg": "image/jpeg",
  "/our-approach-image.png": "image/png",
  "/wwd-barriers.png": "image/png",
  "/wwd-services.png": "image/png",
  "/wwd-stats.png": "image/png",
  "/thesis-image1.png": "image/png",
  "/thesis-image2.png": "image/png",
  "/thesis-pgi-fund.png": "image/png",
  "/favicon.ico": "image/x-icon",
};

console.log("Reading HTML...");
let html = readFileSync(HTML_PATH, "utf-8");

// Replace each image src with base64 data URI
for (const [src, mime] of Object.entries(IMAGES)) {
  const filePath = join(PUBLIC_DIR, src);
  if (!existsSync(filePath)) {
    console.warn(`  SKIP (not found): ${src}`);
    continue;
  }
  const buf = readFileSync(filePath);
  const b64 = buf.toString("base64");
  const dataUri = `data:${mime};base64,${b64}`;

  // Replace all occurrences: src="/pgi-logo.png" → src="data:..."
  const escaped = src.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(src=["'])${escaped}(["'])`, "g");
  const before = html.length;
  html = html.replace(re, `$1${dataUri}$2`);
  if (html.length > before) {
    console.log(`  Embedded: ${src} (${(buf.length / 1024).toFixed(1)} KB)`);
  } else {
    console.warn(`  NOT FOUND in HTML: ${src}`);
  }
}

// Also fix favicon link
const faviconPath = join(PUBLIC_DIR, "favicon.ico");
if (existsSync(faviconPath)) {
  const buf = readFileSync(faviconPath);
  const b64 = buf.toString("base64");
  const dataUri = `data:image/x-icon;base64,${b64}`;
  html = html.replace(/href="\/favicon\.ico"/g, `href="${dataUri}"`);
  console.log("  Embedded: /favicon.ico");
}

// Write the bundled HTML back (also update the single-file export)
const BUNDLED_HTML_PATH = join(BACKEND_PUBLIC, "pangea-export.html");
writeFileSync(BUNDLED_HTML_PATH, html, "utf-8");
console.log(`\nWrote bundled HTML: ${BUNDLED_HTML_PATH} (${(html.length / 1024).toFixed(0)} KB)`);

// Create zip with the bundled HTML
console.log("Creating ZIP...");
const zip = new JSZip();
zip.file("pangea-global-website.html", html);

const zipBuf = await zip.generateAsync({
  type: "nodebuffer",
  compression: "DEFLATE",
  compressionOptions: { level: 6 },
});
writeFileSync(OUT_ZIP, zipBuf);
console.log(`Wrote ZIP: ${OUT_ZIP} (${(zipBuf.length / 1024).toFixed(0)} KB)`);
console.log("Done!");
