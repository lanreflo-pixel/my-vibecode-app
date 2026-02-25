/**
 * build-website-zip.ts
 * Builds a multi-file HTML website for Pangea Global Investments and zips it.
 * Images are included as binary files (NOT base64).
 *
 * Run: cd /home/user/workspace/backend && bun run scripts/build-website-zip.ts
 */

import JSZip from "jszip";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

const IMAGES_SRC = "/home/user/workspace/webapp/public";
const OUT_PATH = "/home/user/workspace/backend/public/pangea-global-website.zip";

// ---------------------------------------------------------------------------
// Shared CSS
// ---------------------------------------------------------------------------

const sharedCSS = `
/* Pangea Global Investments — Shared Stylesheet */

/* ─── Google Fonts ─────────────────────────────────────────────── */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&family=Lora:ital,wght@0,400;0,500;1,400&display=swap');

/* ─── CSS Custom Properties (design tokens) ────────────────────── */
:root {
  --background:    hsl(220, 30%, 97%);
  --foreground:    hsl(226, 60%, 10%);
  --card:          hsl(0, 0%, 100%);
  --border:        hsl(220, 18%, 88%);
  --primary:       hsl(226, 72%, 18%);
  --primary-fg:    hsl(0, 0%, 100%);
  --muted-fg:      hsl(220, 15%, 48%);
  --surface:       hsl(220, 22%, 95%);
  --hero-bg:       hsl(226, 72%, 14%);
  --navy:          hsl(226, 72%, 18%);
  --navy-deep:     hsl(226, 80%, 10%);
  --navy-light:    hsl(226, 55%, 26%);
  --gold:          hsl(43, 52%, 55%);
  --gold-light:    hsl(43, 62%, 65%);
  --warm-white:    hsl(45, 30%, 98%);
}

/* ─── Reset / Base ─────────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; }

body {
  font-family: 'Inter', sans-serif;
  font-weight: 400;
  background: var(--background);
  color: var(--foreground);
  -webkit-font-smoothing: antialiased;
  line-height: 1.6;
}

img { max-width: 100%; display: block; }
a { text-decoration: none; }

h1, h2, h3, h4, h5 {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
}

/* ─── Layout Utilities ─────────────────────────────────────────── */
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 3rem;
}
@media (max-width: 768px) {
  .container { padding: 0 1.5rem; }
}

.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: start; }
.grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1.5rem; }
.grid-4 { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: 1.5rem; }
@media (max-width: 1024px) {
  .grid-2 { grid-template-columns: 1fr; gap: 2rem; }
  .grid-3 { grid-template-columns: 1fr 1fr; }
  .grid-4 { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .grid-3, .grid-4 { grid-template-columns: 1fr; }
}

/* ─── Navigation ───────────────────────────────────────────────── */
.site-header {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 50;
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
}

.nav-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 3rem;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
}
@media (max-width: 768px) {
  .nav-inner { padding: 0 1.5rem; }
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  flex-shrink: 0;
}
.nav-logo img { width: 48px; height: 48px; object-fit: contain; }
.nav-logo-text { display: flex; flex-direction: column; line-height: 1.2; }
.nav-logo-name {
  font-family: 'Playfair Display', serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--foreground);
  letter-spacing: 0.01em;
}
.nav-logo-sub {
  font-family: 'Inter', sans-serif;
  font-size: 0.55rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted-fg);
}

nav.desktop-nav {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 2rem;
}
nav.desktop-nav a {
  font-family: 'Inter', sans-serif;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--muted-fg);
  text-decoration: none;
  letter-spacing: 0.01em;
  position: relative;
  transition: color 0.2s;
}
nav.desktop-nav a:hover,
nav.desktop-nav a.active {
  color: var(--foreground);
}
nav.desktop-nav a::after {
  content: '';
  position: absolute;
  bottom: -3px; left: 0;
  width: 0; height: 1.5px;
  background: var(--navy);
  transition: width 0.25s ease;
}
nav.desktop-nav a:hover::after,
nav.desktop-nav a.active::after {
  width: 100%;
}

.nav-cta {
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background: var(--primary);
  color: #fff;
  padding: 0.625rem 1.25rem;
  border-radius: 2px;
  text-decoration: none;
  transition: background 0.25s;
}
.nav-cta:hover { background: var(--navy-deep); color: #fff; }

@media (max-width: 768px) {
  nav.desktop-nav, .nav-cta { display: none; }
}

/* ─── Hero (dark navy section) ─────────────────────────────────── */
.hero {
  background: var(--hero-bg);
  position: relative;
  overflow: hidden;
}

.hero-slide {
  padding-top: 120px;
  padding-bottom: 64px;
  position: relative;
  z-index: 10;
}

.hero-bg-photo {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  z-index: 0;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(to right,
    hsla(226,72%,8%,0.92) 0%,
    hsla(226,72%,8%,0.62) 55%,
    hsla(226,72%,8%,0.35) 100%);
}

.hero-content {
  position: relative;
  z-index: 10;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 3rem;
}
@media (max-width: 768px) {
  .hero-content { padding: 0 1.5rem; }
  .hero-slide { padding-top: 100px; padding-bottom: 48px; }
}

.overline {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
}
.overline-rule {
  width: 2rem; height: 1px;
  background: rgba(210,175,100,0.7);
  flex-shrink: 0;
}
.overline-text {
  font-family: 'Inter', sans-serif;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold);
}

.hero-heading {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
  font-size: clamp(2.8rem, 6vw, 5.2rem);
  line-height: 1.08;
  letter-spacing: -0.01em;
  color: hsl(45,30%,96%);
  margin-bottom: 1.75rem;
}
.hero-heading em {
  font-style: italic;
  color: var(--gold);
}

.hero-rule {
  width: 2.5rem; height: 2px;
  background: rgba(210,175,100,0.6);
  margin-bottom: 1.5rem;
}

.hero-body {
  font-family: 'Inter', sans-serif;
  font-size: clamp(0.88rem, 1.3vw, 1rem);
  font-weight: 300;
  line-height: 1.75;
  max-width: 520px;
  color: hsl(45,15%,78%);
  margin-bottom: 2.5rem;
}

.btn-gold {
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: var(--gold);
  color: hsl(45,20%,12%);
  padding: 0.875rem 1.75rem;
  border-radius: 2px;
  text-decoration: none;
  transition: background 0.25s;
  border: none; cursor: pointer;
}
.btn-gold:hover { background: var(--gold-light); color: hsl(45,20%,12%); }

.btn-outline {
  display: inline-block;
  font-family: 'Inter', sans-serif;
  font-size: 0.82rem;
  font-weight: 400;
  letter-spacing: 0.04em;
  border: 1.5px solid rgba(180,165,130,0.4);
  color: hsl(45,20%,82%);
  padding: 0.875rem 1.75rem;
  border-radius: 2px;
  text-decoration: none;
  transition: border-color 0.25s, color 0.25s;
}
.btn-outline:hover {
  border-color: rgba(200,185,150,0.75);
  color: hsl(45,30%,95%);
}

.hero-btns {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
}

/* ─── Stats bar ─────────────────────────────────────────────────── */
.stats-bar {
  background: hsla(226,72%,11%,0.75);
  border-top: 1px solid rgba(200,185,150,0.12);
  position: relative;
  z-index: 10;
}
.stats-bar .container { padding-top: 0; padding-bottom: 0; }
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4,1fr);
}
@media (max-width: 768px) {
  .stats-grid { grid-template-columns: repeat(2,1fr); }
}
.stat-item {
  padding: 1.75rem 0;
  padding-right: 2rem;
  border-right: 1px solid rgba(200,185,150,0.1);
}
.stat-item:first-child { padding-left: 0; }
.stat-item:nth-child(n+2) { padding-left: 2rem; }
.stat-item:last-child { border-right: none; }
.stat-value {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 400;
  color: hsl(45,30%,95%);
  line-height: 1.1;
  margin-bottom: 0.3rem;
}
.stat-label {
  font-family: 'Inter', sans-serif;
  font-size: 0.68rem;
  color: hsl(45,12%,55%);
  line-height: 1.5;
}

/* ─── Light sections ────────────────────────────────────────────── */
.section {
  padding: 5rem 0;
}
.section-lg {
  padding: 7rem 0;
}

.section-overline {
  font-family: 'Inter', sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--navy);
  display: block;
  margin-bottom: 1.25rem;
}

.section-rule {
  width: 2.5rem; height: 2px;
  background: var(--navy);
  margin-bottom: 1.75rem;
}

.section-heading {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
  font-size: clamp(2rem, 3.8vw, 3.25rem);
  line-height: 1.1;
  letter-spacing: -0.015em;
  color: var(--foreground);
  margin-bottom: 1.5rem;
}
.section-heading em {
  font-style: italic;
  color: var(--navy);
}

.section-body {
  font-family: 'Inter', sans-serif;
  font-size: 0.9375rem;
  line-height: 1.75;
  color: var(--muted-fg);
}

/* border-top gradient rule */
.border-rule {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border), transparent);
}

/* ─── Cards ─────────────────────────────────────────────────────── */
.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 2rem;
  transition: box-shadow 0.3s, transform 0.3s;
}
.card:hover {
  box-shadow: 0 8px 32px rgba(30,50,140,0.08);
  transform: translateY(-2px);
}

.card-navy {
  background: hsla(226,65%,22%,0.55);
  border: 1px solid hsla(226,40%,30%,0.3);
  padding: 2.5rem;
  transition: background 0.3s;
}
.card-navy:hover { background: hsla(226,65%,24%,0.75); }

.stat-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-left: 3px solid var(--navy);
  border-radius: 6px;
  padding: 2rem 2rem 2rem 1.75rem;
}
.stat-card-value {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.75rem, 5vw, 4rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--navy);
  margin-bottom: 0.75rem;
}
.stat-card-label {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--foreground);
  margin-bottom: 0.25rem;
}
.stat-card-note {
  font-family: 'Inter', sans-serif;
  font-size: 0.78rem;
  color: var(--muted-fg);
}

/* ─── Pull quote ─────────────────────────────────────────────────── */
.pull-quote {
  font-family: 'Lora', serif;
  font-style: italic;
  font-size: clamp(1rem, 1.8vw, 1.25rem);
  line-height: 1.7;
  color: var(--foreground);
}

/* ─── Pillar cards ───────────────────────────────────────────────── */
.pillar-number {
  font-family: 'Inter', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--navy);
  display: block;
  margin-bottom: 1.25rem;
}
.pillar-rule {
  width: 2rem; height: 2px;
  background: var(--navy);
  margin-bottom: 1.25rem;
}
.pillar-title {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
  font-size: 1.375rem;
  letter-spacing: -0.01em;
  line-height: 1.25;
  color: var(--foreground);
  margin-bottom: 1rem;
}
.pillar-body {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  line-height: 1.7;
  color: var(--muted-fg);
}

/* ─── Premium rows ───────────────────────────────────────────────── */
.premium-row {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 2rem;
  padding: 2rem 0;
  border-bottom: 1px solid var(--border);
  transition: background 0.25s;
}
.premium-row:hover {
  background: var(--surface);
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  margin-left: -1.5rem;
  margin-right: -1.5rem;
}
@media (max-width: 640px) {
  .premium-row { grid-template-columns: 1fr; gap: 0.75rem; }
}
.premium-label-wrap { display: flex; align-items: flex-start; gap: 1rem; }
.premium-bar {
  flex-shrink: 0;
  margin-top: 0.35rem;
  width: 3px; height: 1.5rem;
  background: var(--primary);
  border-radius: 2px;
}
.premium-title {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
  font-size: clamp(1.1rem, 1.8vw, 1.45rem);
  line-height: 1.25;
  letter-spacing: -0.01em;
  color: var(--foreground);
}
.premium-desc {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  line-height: 1.8;
  color: var(--muted-fg);
  display: flex;
  align-items: center;
}

/* ─── Quote box with corners ─────────────────────────────────────── */
.quote-box {
  position: relative;
  padding: 3rem 2.5rem;
  border: 1px solid rgba(210,175,100,0.22);
  background: hsla(226,55%,18%,0.6);
  max-width: 52rem;
  margin: 0 auto;
  text-align: center;
}
.quote-box::before,
.quote-box::after {
  content: '';
  position: absolute;
  width: 1.5rem; height: 1.5rem;
}
.quote-box .corner-tl { position:absolute; top:0; left:0; border-top:1.5px solid rgba(210,175,100,0.55); border-left:1.5px solid rgba(210,175,100,0.55); }
.quote-box .corner-tr { position:absolute; top:0; right:0; border-top:1.5px solid rgba(210,175,100,0.55); border-right:1.5px solid rgba(210,175,100,0.55); }
.quote-box .corner-bl { position:absolute; bottom:0; left:0; border-bottom:1.5px solid rgba(210,175,100,0.55); border-left:1.5px solid rgba(210,175,100,0.55); }
.quote-box .corner-br { position:absolute; bottom:0; right:0; border-bottom:1.5px solid rgba(210,175,100,0.55); border-right:1.5px solid rgba(210,175,100,0.55); }
.quote-box .corner-tl, .quote-box .corner-tr, .quote-box .corner-bl, .quote-box .corner-br {
  position: absolute; width: 1.5rem; height: 1.5rem;
}
.quote-box-text {
  font-family: 'Lora', serif;
  font-style: italic;
  font-size: clamp(1rem, 1.8vw, 1.3rem);
  line-height: 1.75;
  color: hsl(45,25%,86%);
}

/* ─── Contact section ────────────────────────────────────────────── */
.contact-section {
  background: var(--surface);
  padding: 5rem 0 6rem;
  border-top: 1px solid var(--border);
}
.contact-label {
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted-fg);
  flex-shrink: 0;
  min-width: 9rem;
}
.contact-value {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  color: var(--foreground);
  transition: color 0.2s;
}
.contact-value:hover { color: var(--navy); }
.contact-line {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  padding: 0.6rem 0;
  border-bottom: 1px solid var(--border);
}
.form-label {
  display: block;
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted-fg);
  margin-bottom: 0.5rem;
}
.form-input {
  display: block;
  width: 100%;
  padding: 0.7rem 0.875rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  color: var(--foreground);
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 6px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.form-input:focus {
  border-color: var(--navy);
  box-shadow: 0 0 0 3px rgba(30,50,140,0.1);
}
textarea.form-input { resize: vertical; min-height: 100px; }
.form-group { margin-bottom: 1.5rem; }
.form-btn {
  width: 100%;
  padding: 0.875rem 1.5rem;
  background: var(--primary);
  color: #fff;
  font-family: 'Inter', sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}
.form-btn:hover { background: var(--navy-deep); }
.form-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 2.5rem;
}
.form-card-title {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
  font-size: 1.35rem;
  color: var(--foreground);
  margin-bottom: 1.75rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border);
}

/* ─── Inner page hero (Our Approach, Thesis, WWD) ─────────────────── */
.inner-hero {
  background: var(--hero-bg);
  padding-top: 140px;
  padding-bottom: 80px;
  position: relative;
  overflow: hidden;
}
.inner-hero-glow {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 15% 60%, hsla(226,55%,30%,0.35) 0%, transparent 55%),
    radial-gradient(ellipse at 85% 20%, hsla(43,52%,30%,0.12) 0%, transparent 50%);
  pointer-events: none;
}
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: hsl(45,15%,55%);
  text-decoration: none;
  margin-bottom: 2.5rem;
  transition: color 0.2s;
}
.back-link:hover { color: var(--gold); }
.inner-hero-heading {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
  font-size: clamp(2.6rem, 5.5vw, 5rem);
  line-height: 1.08;
  letter-spacing: -0.01em;
  color: hsl(45,30%,96%);
  max-width: 780px;
}
.inner-hero-heading em {
  font-style: italic;
  color: var(--gold);
}
.inner-overline {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
}
.inner-overline-rule {
  width: 2rem; height: 1px;
  background: rgba(210,175,100,0.6);
}
.inner-overline-text {
  font-family: 'Inter', sans-serif;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--gold);
}

/* ─── Dark navy sections ─────────────────────────────────────────── */
.section-dark {
  background: var(--hero-bg);
  padding: 5rem 0;
}
.section-dark .section-heading { color: hsl(45,30%,94%); }
.section-dark .section-body { color: hsl(226,20%,70%); }
.section-dark .section-overline { color: var(--gold); }
.section-dark .section-rule { background: rgba(210,175,100,0.6); }

/* ─── Vertical card (thesis page) ───────────────────────────────── */
.vertical-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 2px;
  padding: 2rem;
  position: relative;
}
.vertical-card-num {
  position: absolute;
  top: 1.25rem; right: 1.5rem;
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  font-weight: 400;
  color: var(--border);
  line-height: 1;
  user-select: none;
}
.vertical-tag {
  display: inline-flex;
  align-self: flex-start;
  padding: 0.2rem 0.6rem;
  border-radius: 2px;
  font-size: 0.58rem;
  font-family: 'Inter', sans-serif;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-weight: 600;
  margin-bottom: 1rem;
}
.vertical-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.15rem;
  font-weight: 400;
  line-height: 1.35;
  color: var(--gold);
  padding-right: 2rem;
  margin-bottom: 0.75rem;
}
.vertical-body {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  line-height: 1.78;
  color: var(--muted-fg);
}

/* ─── CTA section ────────────────────────────────────────────────── */
.cta-section {
  padding: 5rem 0;
  border-top: 1px solid rgba(210,175,100,0.1);
}
.cta-section-light {
  background: var(--background);
  border-top: 1px solid var(--border);
}
.cta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  flex-wrap: wrap;
}
.cta-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
.cta-heading {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  line-height: 1.2;
  margin-bottom: 0.75rem;
}
.cta-sub {
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  line-height: 1.7;
  max-width: 480px;
}

/* ─── Footer ─────────────────────────────────────────────────────── */
footer {
  background: var(--hero-bg);
  padding-top: 4rem;
}
.footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3.5rem;
}
@media (max-width: 768px) {
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 2rem; }
}
@media (max-width: 480px) {
  .footer-grid { grid-template-columns: 1fr; }
}
.footer-brand-name {
  font-family: 'Playfair Display', serif;
  font-weight: 500;
  font-size: 1.15rem;
  color: hsl(45,30%,96%);
  margin-bottom: 1rem;
  display: block;
}
.footer-brand-name span { color: var(--gold); }
.footer-brand-desc {
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  line-height: 1.75;
  color: hsl(45,12%,55%);
  max-width: 220px;
}
.footer-col-head {
  font-family: 'Inter', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: hsl(45,30%,88%);
  display: block;
  margin-bottom: 1.25rem;
}
.footer-link {
  display: block;
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  color: hsl(45,15%,68%);
  text-decoration: none;
  margin-bottom: 0.75rem;
  transition: color 0.2s;
}
.footer-link:hover { color: hsl(45,30%,95%); }
.footer-divider {
  height: 1px;
  background: rgba(200,185,150,0.1);
  margin-bottom: 1.5rem;
}
.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
}
.footer-copy {
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  color: hsl(45,12%,45%);
}
.footer-disclaimer {
  font-family: 'Inter', sans-serif;
  font-size: 0.68rem;
  line-height: 1.8;
  color: hsl(45,10%,38%);
  max-width: 900px;
  margin-bottom: 1.5rem;
}
.footer-dl-links {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  padding-bottom: 2.5rem;
}
.footer-dl-link {
  font-family: 'Inter', sans-serif;
  font-size: 0.68rem;
  color: hsl(43,52%,55%);
  text-decoration: none;
  border: 1px solid hsl(43,40%,35%);
  padding: 0.28rem 0.7rem;
  border-radius: 4px;
  transition: color 0.2s, border-color 0.2s;
}
.footer-dl-link:hover {
  color: hsl(43,62%,65%);
  border-color: hsl(43,50%,50%);
}

/* ─── Inner page intro strip ─────────────────────────────────────── */
.intro-strip {
  background: var(--background);
  padding: 4.5rem 0;
  border-bottom: 1px solid var(--border);
}
.intro-pull {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.2rem, 2vw, 1.6rem);
  font-weight: 400;
  line-height: 1.55;
  color: var(--foreground);
}
.attr-row {
  display: flex;
  gap: 2rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border);
  flex-wrap: wrap;
}
.attr-item {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.attr-rule { width: 1.25rem; height: 2px; background: var(--gold); border-radius: 1px; }
.attr-label {
  font-family: 'Inter', sans-serif;
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--muted-fg);
  font-weight: 500;
}

/* ─── Services grid ──────────────────────────────────────────────── */
.services-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 1px solid var(--border);
}
@media (max-width: 768px) {
  .services-grid { grid-template-columns: 1fr; }
}
.service-cell {
  padding: 2.5rem;
  background: var(--card);
  transition: background 0.3s;
}
.service-cell:hover { background: hsl(220,25%,93%); }
.service-cell:nth-child(odd) { border-right: 1px solid var(--border); }
.service-cell:nth-child(-n+2) { border-bottom: 1px solid var(--border); }
.service-num {
  font-family: 'Inter', sans-serif;
  font-size: 2rem;
  font-weight: 300;
  color: rgba(30,50,140,0.12);
  line-height: 1;
  margin-bottom: 1.25rem;
  letter-spacing: -0.02em;
}
.service-title {
  font-family: 'Playfair Display', serif;
  font-weight: 400;
  font-size: 1.35rem;
  color: var(--foreground);
  margin-bottom: 0.85rem;
  line-height: 1.2;
}
.service-body {
  font-family: 'Inter', sans-serif;
  font-size: 0.85rem;
  line-height: 1.75;
  color: var(--muted-fg);
}

/* ─── Stats table ────────────────────────────────────────────────── */
.stats-table {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  border: 1px solid var(--border);
}
@media (max-width: 1024px) {
  .stats-table { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .stats-table { grid-template-columns: 1fr; }
}
.stats-col { border-right: 1px solid var(--border); }
.stats-col:last-child { border-right: none; }
.stats-cell {
  padding: 1.5rem;
  background: var(--card);
  border-bottom: 1px solid var(--border);
  transition: background 0.3s;
}
.stats-cell:last-child { border-bottom: none; }
.stats-cell:hover { background: hsl(220,25%,93%); }
.stats-cell-value {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 400;
  color: var(--primary);
  line-height: 1;
  margin-bottom: 0.5rem;
}
.stats-cell-label {
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--foreground);
  line-height: 1.5;
  margin-bottom: 0.3rem;
}
.stats-cell-source {
  font-family: 'Inter', sans-serif;
  font-size: 0.58rem;
  color: var(--muted-fg);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* ─── Barrier cell (dark col) ────────────────────────────────────── */
.barrier-col {
  background: var(--hero-bg);
}
.barrier-cell {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  border-bottom: 1px solid rgba(200,185,150,0.1);
  transition: background 0.3s;
}
.barrier-cell:last-child { border-bottom: none; }
.barrier-cell:hover { background: hsla(226,65%,18%,0.6); }
.barrier-num {
  flex-shrink: 0;
  width: 1.75rem; height: 1.75rem;
  border: 1px solid rgba(210,175,100,0.4);
  border-radius: 4px;
  font-family: 'Inter', sans-serif;
  font-size: 0.58rem;
  font-weight: 600;
  color: var(--gold);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
}
.barrier-title {
  font-family: 'Playfair Display', serif;
  font-size: 0.95rem;
  color: hsl(45,30%,93%);
  margin-bottom: 0.35rem;
  line-height: 1.3;
}
.barrier-body {
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  line-height: 1.68;
  color: hsl(45,12%,55%);
}

/* ─── Quote with corner accents (light bg) ───────────────────────── */
.quote-light {
  position: relative;
  padding: 3.5rem 4rem;
  border: 1px solid var(--border);
  text-align: center;
  max-width: 56rem;
  margin: 0 auto;
}
.quote-light .corner-tl { position:absolute; top:0; left:0; width:1.5rem; height:1.5rem; border-top:2px solid var(--navy); border-left:2px solid var(--navy); }
.quote-light .corner-tr { position:absolute; top:0; right:0; width:1.5rem; height:1.5rem; border-top:2px solid var(--navy); border-right:2px solid var(--navy); }
.quote-light .corner-bl { position:absolute; bottom:0; left:0; width:1.5rem; height:1.5rem; border-bottom:2px solid var(--navy); border-left:2px solid var(--navy); }
.quote-light .corner-br { position:absolute; bottom:0; right:0; width:1.5rem; height:1.5rem; border-bottom:2px solid var(--navy); border-right:2px solid var(--navy); }
.quote-light-text {
  font-family: 'Lora', serif;
  font-style: italic;
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  line-height: 1.65;
  color: var(--foreground);
  margin-bottom: 1.25rem;
}
.quote-cite {
  font-family: 'Inter', sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted-fg);
}

/* ─── PGI Fund card ──────────────────────────────────────────────── */
.pgi-fund-card {
  border: 1px solid rgba(210,175,100,0.3);
  border-radius: 2px;
  padding: 2.5rem 3rem;
  text-align: center;
  background: hsla(226,72%,14%,0.6);
  backdrop-filter: blur(8px);
  min-width: 260px;
  display: inline-block;
}
.pgi-fund-name {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  color: var(--gold);
  margin-bottom: 1rem;
  letter-spacing: 0.02em;
}
.pgi-fund-tags {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1.75rem;
}
.pgi-fund-tag {
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  color: hsl(45,15%,60%);
  letter-spacing: 0.04em;
}

/* ─── Approach pillar icon block ─────────────────────────────────── */
.pillar-icon {
  width: 2.75rem; height: 2.75rem;
  background: var(--hero-bg);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}
.pillar-icon svg {
  width: 16px; height: 16px;
  stroke: var(--gold);
  stroke-width: 1.5;
  fill: none;
}

/* ─── Responsive helpers ─────────────────────────────────────────── */
@media (max-width: 768px) {
  .section, .section-lg { padding: 3rem 0; }
  .inner-hero { padding-top: 100px; padding-bottom: 56px; }
  .premium-row { grid-template-columns: 1fr; }
  .quote-light { padding: 2rem 1.5rem; }
  .cta-row { flex-direction: column; }
  .service-cell:nth-child(odd) { border-right: none; }
  .service-cell:nth-child(-n+2) { border-bottom: 1px solid var(--border); }
  .service-cell:nth-child(n) { border-bottom: 1px solid var(--border); }
  .service-cell:last-child { border-bottom: none; }
}
`;

// ---------------------------------------------------------------------------
// HTML template helper
// ---------------------------------------------------------------------------

function htmlPage(params: {
  title: string;
  activeNav: string;
  bodyContent: string;
  extraHead?: string;
}): string {
  const navItems = [
    { label: "What We Do", href: "what-we-do.html" },
    { label: "Thesis", href: "investment-thesis.html" },
    { label: "Approach", href: "our-approach.html" },
  ];

  const navLinks = navItems
    .map(
      (n) =>
        `<a href="${n.href}"${n.label === params.activeNav ? ' class="active"' : ""}>${n.label}</a>`
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${params.title} | Pangea Global Investments</title>
  <meta name="description" content="Pangea Global Investments — Africa-focused financial inclusion platform deploying structured private capital." />
  <link rel="icon" href="images/favicon.ico" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@300;400;500;600&family=Lora:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css" />
  ${params.extraHead ?? ""}
</head>
<body>

  <!-- ─── Navigation ─────────────────────────────────────────── -->
  <header class="site-header">
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">
        <img src="images/pgi-logo.png" alt="PGI — Pangea Global Investments" />
        <div class="nav-logo-text">
          <span class="nav-logo-name">Pangea Global</span>
          <span class="nav-logo-sub">Investments</span>
        </div>
      </a>

      <nav class="desktop-nav">
        ${navLinks}
      </nav>

      <a href="index.html#contact" class="nav-cta">Inquire</a>
    </div>
  </header>

  <!-- ─── Page Content ───────────────────────────────────────── -->
  ${params.bodyContent}

  <!-- ─── Footer ─────────────────────────────────────────────── -->
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div>
          <span class="footer-brand-name">Invest<span>Pangea</span></span>
          <p class="footer-brand-desc">An Africa-focused financial inclusion platform deploying structured private capital into the institutions building formal financial access across the continent.</p>
        </div>
        <div>
          <span class="footer-col-head">Platform</span>
          <a href="what-we-do.html" class="footer-link">What We Do</a>
          <a href="our-approach.html" class="footer-link">Our Approach</a>
          <a href="investment-thesis.html" class="footer-link">Investment Themes</a>
          <a href="investment-thesis.html" class="footer-link">The Market</a>
        </div>
        <div>
          <span class="footer-col-head">Investment Management</span>
          <a href="index.html#contact" class="footer-link">PGI Fund</a>
          <a href="index.html#strategy" class="footer-link">Investment Strategy</a>
          <a href="index.html#contact" class="footer-link">For Investors</a>
          <a href="index.html#contact" class="footer-link">Investor Enquiries</a>
        </div>
        <div>
          <span class="footer-col-head">Connect</span>
          <a href="index.html#contact" class="footer-link">Contact</a>
          <a href="mailto:hello@investpangea.com" class="footer-link">hello@investpangea.com</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" class="footer-link">LinkedIn</a>
        </div>
      </div>

      <div class="footer-divider"></div>

      <div class="footer-bottom">
        <p class="footer-copy">&copy; 2026 Pangea Global Investments. All rights reserved.</p>
        <p class="footer-copy">Toronto &middot; Nairobi &middot; Lagos</p>
      </div>

      <p class="footer-disclaimer">
        This website is for informational purposes only and does not constitute an offer to sell or a
        solicitation of an offer to buy any securities or investment products. Investment in private
        credit involves significant risks, including the risk of loss of principal. Past performance is
        not indicative of future results. Nothing on this website should be construed as investment,
        legal, tax, or regulatory advice. Prospective investors should conduct their own due diligence
        and consult independent professional advisors.
      </p>

      <div class="footer-dl-links">
        <a href="#" class="footer-dl-link">&#8595; Download ZIP</a>
      </div>
    </div>
  </footer>

</body>
</html>`;
}

// ---------------------------------------------------------------------------
// index.html — Home page
// ---------------------------------------------------------------------------

const indexBody = `
  <!-- Hero -->
  <section class="hero" style="min-height: 100vh; display: flex; flex-direction: column;">

    <!-- Slide 0 background (Toronto) -->
    <div class="hero-bg-photo" style="background-image: url('images/toronto.jpg');"></div>
    <div class="hero-overlay"></div>

    <div class="hero-slide" style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
      <div class="hero-content">
        <div class="overline">
          <div class="overline-rule"></div>
          <span class="overline-text">Toronto, Canada</span>
        </div>

        <h1 class="hero-heading">
          Where Capital<br>
          <em>Meets</em><br>
          African Ambition
        </h1>

        <div class="hero-rule"></div>

        <p class="hero-body">
          From Toronto, we source and structure capital from North America's deepest institutional markets,
          channelling it into Africa's most promising credit opportunities.
        </p>

        <div class="hero-btns">
          <a href="what-we-do.html" class="btn-gold">Our Platform</a>
          <a href="investment-thesis.html" class="btn-outline">PGI Fund &rarr;</a>
        </div>

        <!-- Slide thumbnails -->
        <div style="display:flex; gap:2rem; margin-top:3rem; flex-wrap:wrap;">
          <div style="text-align:center; opacity:0.65; cursor:pointer;">
            <img src="images/toronto.jpg" alt="Toronto" style="width:80px;height:52px;object-fit:cover;border-radius:2px;border:2px solid rgba(210,175,100,0.7);">
            <p style="font-family:'Inter',sans-serif;font-size:0.55rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--gold);margin-top:0.4rem;">Toronto</p>
          </div>
          <div style="text-align:center; opacity:0.5; cursor:pointer;">
            <img src="images/nairobi.jpg" alt="Nairobi" style="width:80px;height:52px;object-fit:cover;border-radius:2px;">
            <p style="font-family:'Inter',sans-serif;font-size:0.55rem;letter-spacing:0.1em;text-transform:uppercase;color:hsl(45,15%,48%);margin-top:0.4rem;">Nairobi</p>
          </div>
          <div style="text-align:center; opacity:0.5; cursor:pointer;">
            <img src="images/lagos.jpg" alt="Lagos" style="width:80px;height:52px;object-fit:cover;border-radius:2px;">
            <p style="font-family:'Inter',sans-serif;font-size:0.55rem;letter-spacing:0.1em;text-transform:uppercase;color:hsl(45,15%,48%);margin-top:0.4rem;">Lagos</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats bar -->
    <div class="stats-bar">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item">
            <p class="stat-value">$330B+</p>
            <p class="stat-label">Unmet Credit Demand Across Africa</p>
          </div>
          <div class="stat-item">
            <p class="stat-value">3%</p>
            <p class="stat-label">Formal Credit Penetration in Nigeria</p>
          </div>
          <div class="stat-item">
            <p class="stat-value">1,000+</p>
            <p class="stat-label">African Fintechs in Operation &mdash; and Growing</p>
          </div>
          <div class="stat-item">
            <p class="stat-value">0.3%</p>
            <p class="stat-label">Of Global Private Credit Deployed in Africa</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ── 01 The Problem ── -->
  <section id="thesis" class="section-lg" style="background: var(--background); position:relative;">
    <div class="border-rule" style="position:absolute;top:0;left:0;right:0;"></div>
    <div class="container">
      <div class="grid-2">

        <!-- Left -->
        <div>
          <span class="section-overline">01 &mdash; The Problem</span>
          <div class="section-rule"></div>
          <h2 class="section-heading">
            The Credit Gap Is Structural.
            <em> Not Cyclical.</em>
          </h2>
          <p class="section-body" style="margin-bottom:1.25rem;">
            Africa has made remarkable progress in financial account ownership. Mobile money has connected
            hundreds of millions of people to the financial system for the first time. But account ownership
            is not the same as financial access. The real crisis &mdash; and the real opportunity &mdash; is the credit gap.
          </p>
          <p class="section-body" style="margin-bottom:2.5rem;">
            African banks are constrained by short-term deposit bases, rigid collateral requirements, and capital
            adequacy rules designed for a different kind of economy. Fintechs can reach the underserved, but they
            need debt capital to lend at scale. Private credit is the missing infrastructure.
          </p>

          <!-- Pull quote -->
          <div style="border-left:3px solid var(--navy);padding-left:1.5rem;">
            <p class="pull-quote" style="font-size:clamp(1rem,1.7vw,1.2rem);line-height:1.6;color:var(--foreground);">
              &ldquo;Financial inclusion is not the nicest thing to do with private capital in Africa.
              It is the most commercially rational thing to do.&rdquo;
            </p>
            <cite style="display:block;margin-top:0.75rem;font-family:'Inter',sans-serif;font-size:0.62rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--muted-fg);font-style:normal;">
              &mdash; The Pangea Investment Thesis, 2026
            </cite>
          </div>
        </div>

        <!-- Right — stat cards -->
        <div style="padding-top:4rem;" class="space-y-4">
          <div class="stat-card" style="margin-bottom:1rem;">
            <div class="stat-card-value">$331B</div>
            <p class="stat-card-label">Estimated credit gap</p>
            <p class="stat-card-note">across Sub-Saharan Africa</p>
          </div>
          <div class="stat-card" style="margin-bottom:1rem;">
            <div class="stat-card-value">54</div>
            <p class="stat-card-label">African nations, one thesis</p>
            <p class="stat-card-note">unified under financial inclusion</p>
          </div>
          <div class="stat-card">
            <div class="stat-card-value">2x</div>
            <p class="stat-card-label">GDP growth vs. global avg.</p>
            <p class="stat-card-note">driven by demographic expansion</p>
          </div>
        </div>
      </div>
    </div>
    <div class="border-rule" style="position:absolute;bottom:0;left:0;right:0;"></div>
  </section>

  <!-- ── 02 Our Approach ── -->
  <section id="approach" class="section-lg" style="background: var(--background);">
    <div class="container">
      <div style="max-width:40rem;margin-bottom:5rem;">
        <span class="section-overline">02 &mdash; Our Approach</span>
        <div class="section-rule"></div>
        <h2 class="section-heading">How Pangea Creates Value</h2>
        <p class="section-body">
          We do not invest in fintechs. We are the debt infrastructure behind them &mdash; the warehouse line
          that allows a Nigerian digital lender to grow from 5,000 to 50,000 borrowers.
        </p>
      </div>

      <!-- Three pillars -->
      <div style="background:var(--surface);border-radius:8px;padding:2.5rem 2rem;margin-bottom:5rem;">
        <div class="grid-3">
          <div class="card">
            <span class="pillar-number">01</span>
            <div class="pillar-rule"></div>
            <h3 class="pillar-title">Contractual Returns</h3>
            <p class="pillar-body">Our return is contractual, not equity-dependent. We are senior lenders to proven fintech operators &mdash; the coupon is fixed, the covenant is legal.</p>
          </div>
          <div class="card">
            <span class="pillar-number">02</span>
            <div class="pillar-rule"></div>
            <h3 class="pillar-title">Measurable Impact</h3>
            <p class="pillar-body">Every loan we fund has a traceable end borrower. Impact is not a narrative &mdash; it is a data point. We report on it with the same rigour as financial returns.</p>
          </div>
          <div class="card">
            <span class="pillar-number">03</span>
            <div class="pillar-rule"></div>
            <h3 class="pillar-title">Institutional Discipline</h3>
            <p class="pillar-body">We operate with the rigour of a tier-1 credit desk. Covenant packages, reporting standards, and legal frameworks built for institutional LPs.</p>
          </div>
        </div>
      </div>

      <!-- Bottom editorial -->
      <div class="grid-2" style="border-top:1px solid var(--border);padding-top:3.5rem;">
        <div>
          <div class="section-rule"></div>
          <h3 style="font-family:'Playfair Display',serif;font-weight:400;font-size:clamp(1.5rem,2.6vw,2.25rem);letter-spacing:-0.01em;line-height:1.2;color:var(--foreground);">
            Financial Inclusion Is the <em style="color:var(--navy);">Master Vertical</em>
          </h3>
        </div>
        <div>
          <p class="section-body" style="margin-bottom:1.5rem;">
            Every major impact and return theme in African private credit flows through the financial inclusion thesis.
            We do not need to be a generalist to be diversified. We need to be a specialist in the right place.
          </p>
          <div style="display:flex;gap:2.5rem;flex-wrap:wrap;border-top:1px solid var(--border);padding-top:1.5rem;">
            <div>
              <div style="font-family:'Inter',sans-serif;font-weight:600;font-size:0.78rem;letter-spacing:0.04em;color:var(--navy);text-transform:uppercase;">Senior Secured</div>
              <div style="font-family:'Inter',sans-serif;font-size:0.78rem;color:var(--muted-fg);margin-top:0.25rem;">Position in capital stack</div>
            </div>
            <div>
              <div style="font-family:'Inter',sans-serif;font-weight:600;font-size:0.78rem;letter-spacing:0.04em;color:var(--navy);text-transform:uppercase;">USD-denominated</div>
              <div style="font-family:'Inter',sans-serif;font-size:0.78rem;color:var(--muted-fg);margin-top:0.25rem;">Currency of facility agreements</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ── 03 Investment Strategy ── -->
  <section id="strategy" class="section-dark" style="position:relative;overflow:hidden;">
    <div style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 80% 10%,hsla(226,55%,35%,0.3) 0%,transparent 55%),radial-gradient(ellipse at 10% 90%,hsla(226,72%,8%,0.5) 0%,transparent 50%);"></div>
    <div class="container" style="position:relative;z-index:10;">
      <div style="max-width:40rem;margin-bottom:5rem;">
        <span class="section-overline" style="color:var(--gold);">03 &mdash; Investment Strategy</span>
        <div style="width:2.5rem;height:2px;background:rgba(210,175,100,0.6);margin-bottom:1.5rem;"></div>
        <h2 style="font-family:'Playfair Display',serif;font-weight:400;font-size:clamp(2rem,4vw,3.25rem);line-height:1.1;letter-spacing:-0.01em;color:hsl(45,30%,94%);margin-bottom:1rem;">
          Four Sectors. One Coherent Thesis.
        </h2>
        <p style="font-family:'Inter',sans-serif;font-size:0.875rem;line-height:1.7;color:hsl(226,20%,70%);">
          Financial inclusion is the trunk from which every other investment theme branches.
        </p>
      </div>

      <!-- 2x2 sector grid -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1px;background:hsl(226,55%,18%);border:1px solid hsla(226,40%,28%,0.5);margin-bottom:5rem;">
        <div class="card-navy">
          <div style="font-family:'Inter',sans-serif;font-size:0.7rem;font-weight:600;letter-spacing:0.22em;color:var(--gold);margin-bottom:1.25rem;">01</div>
          <h3 style="font-family:'Playfair Display',serif;font-size:clamp(1.25rem,2vw,1.6rem);color:hsl(45,30%,93%);margin-bottom:0.75rem;">Consumer Lending</h3>
          <p style="font-family:'Inter',sans-serif;font-size:0.84rem;line-height:1.75;color:hsl(226,15%,65%);">Digital lenders extending credit to underserved households and micro-entrepreneurs. The front line of financial inclusion.</p>
        </div>
        <div class="card-navy">
          <div style="font-family:'Inter',sans-serif;font-size:0.7rem;font-weight:600;letter-spacing:0.22em;color:var(--gold);margin-bottom:1.25rem;">02</div>
          <h3 style="font-family:'Playfair Display',serif;font-size:clamp(1.25rem,2vw,1.6rem);color:hsl(45,30%,93%);margin-bottom:0.75rem;">SME Finance</h3>
          <p style="font-family:'Inter',sans-serif;font-size:0.84rem;line-height:1.75;color:hsl(226,15%,65%);">Working capital and growth financing for Africa's small businesses &mdash; the engine of job creation and economic mobility.</p>
        </div>
        <div class="card-navy">
          <div style="font-family:'Inter',sans-serif;font-size:0.7rem;font-weight:600;letter-spacing:0.22em;color:var(--gold);margin-bottom:1.25rem;">03</div>
          <h3 style="font-family:'Playfair Display',serif;font-size:clamp(1.25rem,2vw,1.6rem);color:hsl(45,30%,93%);margin-bottom:0.75rem;">AgriFinance</h3>
          <p style="font-family:'Inter',sans-serif;font-size:0.84rem;line-height:1.75;color:hsl(226,15%,65%);">Credit solutions for smallholder farmers and agricultural value chains, unlocking productivity and food security.</p>
        </div>
        <div class="card-navy">
          <div style="font-family:'Inter',sans-serif;font-size:0.7rem;font-weight:600;letter-spacing:0.22em;color:var(--gold);margin-bottom:1.25rem;">04</div>
          <h3 style="font-family:'Playfair Display',serif;font-size:clamp(1.25rem,2vw,1.6rem);color:hsl(45,30%,93%);margin-bottom:0.75rem;">Climate &amp; Energy</h3>
          <p style="font-family:'Inter',sans-serif;font-size:0.84rem;line-height:1.75;color:hsl(226,15%,65%);">Financing the transition to distributed energy access &mdash; solar, clean cooking, sustainable infrastructure.</p>
        </div>
      </div>

      <!-- Quote box -->
      <div class="quote-box" style="max-width:52rem;margin:0 auto;text-align:center;">
        <span class="corner-tl"></span>
        <span class="corner-tr"></span>
        <span class="corner-bl"></span>
        <span class="corner-br"></span>
        <p class="quote-box-text">
          &ldquo;The gap is structural. The capital is scarce. The returns are contractual.
          The impact is measurable. The tailwinds are accelerating.&rdquo;
        </p>
      </div>
    </div>
  </section>

  <!-- ── 04 The Thesis / Impact & Return ── -->
  <section class="section-lg" style="background:var(--background);border-top:1px solid var(--border);">
    <div class="container">
      <div style="max-width:56rem;margin-bottom:5rem;">
        <span class="section-overline">04 &mdash; The Thesis</span>
        <div class="section-rule"></div>
        <h2 style="font-family:'Playfair Display',serif;font-weight:400;font-style:italic;font-size:clamp(2.2rem,5vw,4.25rem);line-height:1.08;letter-spacing:-0.015em;color:var(--foreground);">
          Impact and Return <span style="font-style:normal;color:var(--primary);">Are the Same Trade</span>
        </h2>
      </div>

      <div class="grid-2" style="margin-bottom:5rem;">
        <div>
          <p style="font-family:'Inter',sans-serif;font-size:0.9rem;line-height:1.85;color:var(--muted-fg);">
            The structural credit gap that creates impact &mdash; the absence of formal credit for underserved Africans &mdash;
            is precisely the gap that generates premium risk-adjusted returns for lenders who can navigate it. The complexity
            premium, the scarcity premium, and the DFI impact arbitrage all flow from the same underlying market dynamic.
          </p>
        </div>
        <div>
          <div style="border-left:3px solid var(--primary);padding-left:1.5rem;height:100%;display:flex;align-items:center;">
            <p class="pull-quote">
              &ldquo;We do not trade return for impact. The thesis generates both.&rdquo;
            </p>
          </div>
        </div>
      </div>

      <!-- Premium rows -->
      <div style="border-top:1px solid var(--border);">
        <div class="premium-row">
          <div class="premium-label-wrap">
            <div class="premium-bar"></div>
            <h3 class="premium-title">Complexity Premium</h3>
          </div>
          <div class="premium-desc">
            <p>Operating in markets where few institutional lenders have the expertise or infrastructure commands a structural yield advantage.</p>
          </div>
        </div>
        <div class="premium-row">
          <div class="premium-label-wrap">
            <div class="premium-bar"></div>
            <h3 class="premium-title">Scarcity Premium</h3>
          </div>
          <div class="premium-desc">
            <p>Debt capital is scarce relative to the opportunity. Scarcity means terms, pricing, and covenant control favor the lender.</p>
          </div>
        </div>
        <div class="premium-row">
          <div class="premium-label-wrap">
            <div class="premium-bar"></div>
            <h3 class="premium-title">DFI Impact Arbitrage</h3>
          </div>
          <div class="premium-desc">
            <p>Development finance institutions co-invest at concessional rates alongside commercial capital, directly enhancing risk-adjusted returns.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ── 05 Contact ── -->
  <section id="contact" class="contact-section">
    <div class="container">
      <div class="grid-2">

        <!-- Left -->
        <div>
          <span class="section-overline">05 &mdash; Contact</span>
          <div class="section-rule"></div>
          <h2 class="section-heading" style="margin-bottom:1.5rem;">Begin a Conversation</h2>
          <p class="section-body" style="max-width:22rem;margin-bottom:2.5rem;">
            Pangea Global Investments Inc. is open to institutional investors, family offices, and accredited investors.
            We welcome inquiries from prospective LPs, DFI partners, and aligned co-investors.
          </p>

          <div class="contact-line">
            <span class="contact-label">Investor Relations</span>
            <a href="mailto:partners@investpangea.com" class="contact-value">partners@investpangea.com</a>
          </div>
          <div class="contact-line">
            <span class="contact-label">General</span>
            <a href="mailto:info@pgi.fund" class="contact-value">info@pgi.fund</a>
          </div>
        </div>

        <!-- Right — form -->
        <div class="form-card">
          <h3 class="form-card-title">Investor Inquiry</h3>
          <form action="mailto:partners@investpangea.com" method="GET">
            <div class="form-group">
              <label class="form-label" for="name">Full Name</label>
              <input class="form-input" type="text" id="name" name="name" placeholder="Your full name" />
            </div>
            <div class="form-group">
              <label class="form-label" for="org">Organization</label>
              <input class="form-input" type="text" id="org" name="org" placeholder="Firm or institution" />
            </div>
            <div class="form-group">
              <label class="form-label" for="email">Email Address</label>
              <input class="form-input" type="email" id="email" name="email" placeholder="your@email.com" />
            </div>
            <div class="form-group">
              <label class="form-label" for="message">Message</label>
              <textarea class="form-input" id="message" name="body" rows="4" placeholder="Tell us about your interest or inquiry..."></textarea>
            </div>
            <button type="submit" class="form-btn">Submit Inquiry</button>
          </form>
        </div>

      </div>
    </div>
  </section>
`;

// ---------------------------------------------------------------------------
// what-we-do.html
// ---------------------------------------------------------------------------

const wwdBody = `
  <!-- Inner Hero -->
  <section class="inner-hero">
    <div class="inner-hero-glow"></div>
    <div class="container" style="position:relative;z-index:10;">
      <a href="index.html" class="back-link">&larr; Back to Home</a>

      <div class="inner-overline">
        <div class="inner-overline-rule"></div>
        <span class="inner-overline-text">What We Do</span>
      </div>

      <h1 class="inner-hero-heading">
        A Platform Built<br>
        Around <em>One Conviction</em>
      </h1>

      <div style="width:2.5rem;height:2px;background:rgba(210,175,100,0.6);margin:1.5rem 0;"></div>

      <p style="font-family:'Inter',sans-serif;font-size:clamp(0.9rem,1.4vw,1.05rem);font-weight:300;line-height:1.75;max-width:560px;color:hsl(45,15%,72%);">
        Financial inclusion is not a charitable aspiration. It is the most structurally significant
        economic opportunity in the world's fastest-growing continent &mdash; and private capital is the
        missing infrastructure that unlocks it.
      </p>
    </div>
  </section>

  <!-- Services -->
  <section class="section-lg" style="background:var(--background);">
    <div class="container">
      <span class="section-overline">Our Services</span>
      <div class="section-rule"></div>
      <h2 class="section-heading" style="margin-bottom:3rem;">How We Work</h2>

      <div class="services-grid">
        <div class="service-cell">
          <p class="service-num">01</p>
          <h3 class="service-title">Capital Deployment</h3>
          <p class="service-body">We channel institutional and impact capital into structured debt facilities &mdash; warehouse lines, revolving credit, and term loans &mdash; for the fintechs, microfinance institutions, and SME lenders that are expanding formal financial access across West Africa and beyond.</p>
        </div>
        <div class="service-cell">
          <p class="service-num">02</p>
          <h3 class="service-title">Ecosystem Engagement</h3>
          <p class="service-body">We work alongside regulators, development finance institutions, and private sector partners to build the operating environment that enables financial inclusion at scale &mdash; from policy dialogue to market infrastructure development.</p>
        </div>
        <div class="service-cell">
          <p class="service-num">03</p>
          <h3 class="service-title">Investor Access</h3>
          <p class="service-body">Through our investment management platform at PGI Fund, we provide institutional investors &mdash; commercial, impact, and concessional &mdash; with structured access to Africa's private credit opportunity with institutional-grade reporting, governance, and risk management.</p>
        </div>
        <div class="service-cell">
          <p class="service-num">04</p>
          <h3 class="service-title">Knowledge &amp; Insight</h3>
          <p class="service-body">We publish research, data, and analysis on Africa's financial inclusion landscape &mdash; helping investors, policymakers, and practitioners make more informed decisions. Our cross-border lens, spanning Nigeria, West Africa, and North America, is central to how we think.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- The Problem section -->
  <section class="section-lg" style="background:var(--surface);">
    <div class="container">
      <span class="section-overline">The Problem</span>
      <div class="section-rule"></div>

      <h2 class="section-heading" style="margin-bottom:1.5rem;max-width:700px;">
        The Credit Gap Is <em style="color:var(--primary);">Structural.</em> Not Cyclical.
      </h2>

      <div class="grid-2" style="margin-bottom:3.5rem;">
        <p class="section-body">
          Africa has made remarkable progress in financial account ownership. Mobile money has connected
          hundreds of millions of people to the financial system for the first time. But account ownership
          is not the same as financial access. The real crisis &mdash; and the real opportunity &mdash; is the credit gap.
        </p>
        <p class="section-body">
          African banks are constrained by short-term deposit bases, rigid collateral requirements, and capital
          adequacy rules designed for a different kind of economy. They will not solve this problem. Fintechs
          can reach the underserved, but they need debt capital to lend at scale. Private credit is the missing infrastructure.
        </p>
      </div>

      <!-- Stats + barriers 3-col table -->
      <div class="stats-table">
        <!-- Col 1 — stats left -->
        <div class="stats-col">
          <div class="stats-cell">
            <p class="stats-cell-value">26%</p>
            <p class="stats-cell-label">Nigerian Adults Remain Formally Unbanked</p>
            <p class="stats-cell-source">EFInA / CBN, 2023</p>
          </div>
          <div class="stats-cell">
            <p class="stats-cell-value">3%</p>
            <p class="stats-cell-label">Formal Credit Penetration in Nigeria vs 40% CBN Target</p>
            <p class="stats-cell-source">CBN, 2023</p>
          </div>
          <div class="stats-cell">
            <p class="stats-cell-value">$9B</p>
            <p class="stats-cell-label">Unmet Annual SME Credit Demand &mdash; Nigeria Alone</p>
            <p class="stats-cell-source">IFC, 2022</p>
          </div>
        </div>

        <!-- Col 2 — stats right -->
        <div class="stats-col">
          <div class="stats-cell">
            <p class="stats-cell-value">600M</p>
            <p class="stats-cell-label">Africans Without Reliable Electricity &mdash; Served via Fintech-Enabled PAYG</p>
            <p class="stats-cell-source">IEA, 2024</p>
          </div>
          <div class="stats-cell">
            <p class="stats-cell-value">55%</p>
            <p class="stats-cell-label">Of the Global Unbanked Population Are Women</p>
            <p class="stats-cell-source">World Bank Findex, 2025</p>
          </div>
          <div class="stats-cell">
            <p class="stats-cell-value">$100B</p>
            <p class="stats-cell-label">Annual African Remittances &mdash; Cross-Border Fintech Opportunity</p>
            <p class="stats-cell-source">World Bank, 2024</p>
          </div>
        </div>

        <!-- Col 3 — barriers (dark) -->
        <div class="stats-col barrier-col">
          <div class="barrier-cell">
            <div class="barrier-num">01</div>
            <div>
              <h4 class="barrier-title">No Credit History</h4>
              <p class="barrier-body">80%+ of African SMEs operate informally. No payslip, no tax filings, no audited accounts. Traditional credit scoring excludes them entirely.</p>
            </div>
          </div>
          <div class="barrier-cell">
            <div class="barrier-num">02</div>
            <div>
              <h4 class="barrier-title">Collateral Deficits</h4>
              <p class="barrier-body">Unclear land titles, weak movable asset registries, and inconsistent property rights make conventional collateral-backed lending structurally impractical.</p>
            </div>
          </div>
          <div class="barrier-cell">
            <div class="barrier-num">03</div>
            <div>
              <h4 class="barrier-title">Short-Term Bank Capital</h4>
              <p class="barrier-body">Nigerian banks are funded by 90-day deposits. SMEs need 12&ndash;48 month facilities. The structural mismatch makes business lending unattractive for banks.</p>
            </div>
          </div>
          <div class="barrier-cell">
            <div class="barrier-num">04</div>
            <div>
              <h4 class="barrier-title">DFI Speed &amp; Scale</h4>
              <p class="barrier-body">Development finance institutions have the mandate but not the speed or flexibility. Ticket sizes below $20M are frequently uneconomical for large DFIs to originate directly.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Quote -->
  <section class="section-lg" style="background:var(--background);">
    <div class="container">
      <div class="quote-light">
        <div class="corner-tl"></div>
        <div class="corner-tr"></div>
        <div class="corner-bl"></div>
        <div class="corner-br"></div>
        <p class="quote-light-text">
          &ldquo;Financial inclusion is not the nicest thing to do with private capital in Africa.
          <br>It is the <strong style="font-family:'Lora',serif;font-style:normal;font-weight:600;color:var(--primary);">most commercially rational</strong> thing to do.&rdquo;
        </p>
        <p class="quote-cite">&mdash; The Pangea Investment Thesis, 2026</p>
      </div>
    </div>
  </section>
`;

// ---------------------------------------------------------------------------
// our-approach.html
// ---------------------------------------------------------------------------

const approachBody = `
  <!-- Inner Hero -->
  <section class="inner-hero">
    <div class="inner-hero-glow"></div>
    <div class="container" style="position:relative;z-index:10;">
      <a href="index.html" class="back-link">&larr; Back</a>

      <div class="inner-overline">
        <div class="inner-overline-rule"></div>
        <span class="inner-overline-text">Our Approach</span>
      </div>

      <h1 class="inner-hero-heading">
        How Pangea <em>Creates Value</em>
      </h1>
    </div>
  </section>

  <!-- Intro strip -->
  <section class="intro-strip">
    <div class="container">
      <div class="grid-2">
        <div>
          <p class="intro-pull">We do not invest in fintechs. We are the debt infrastructure behind them.</p>
        </div>
        <div>
          <p class="section-body">
            The warehouse line that allows a Nigerian digital lender to grow from 5,000 to 50,000
            borrowers. Our return is contractual. Our impact is measurable. Our approach is institutional.
          </p>
          <div class="attr-row">
            <div class="attr-item">
              <div class="attr-rule"></div>
              <span class="attr-label">Contractual Return</span>
            </div>
            <div class="attr-item">
              <div class="attr-rule"></div>
              <span class="attr-label">Measurable Impact</span>
            </div>
            <div class="attr-item">
              <div class="attr-rule"></div>
              <span class="attr-label">Institutional Grade</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Six Pillars -->
  <section class="section-lg" style="background:var(--background);">
    <div class="container">
      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:3.5rem;">
        <div style="width:2rem;height:1px;background:rgba(210,175,100,0.5);"></div>
        <span style="font-family:'Inter',sans-serif;font-size:0.62rem;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">Six Pillars</span>
      </div>

      <div class="grid-3">

        <div class="card">
          <div class="pillar-icon">
            <!-- layers icon -->
            <svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          </div>
          <h3 class="pillar-title" style="color:var(--gold);">Structured Private Debt</h3>
          <p class="pillar-body">We deploy capital as senior secured debt &mdash; warehouse lines, revolvers, and term loans &mdash; not equity. This means we sit first in the repayment waterfall, earn contractually, and have enforceable covenants over borrower behaviour. Structure is our edge.</p>
        </div>

        <div class="card">
          <div class="pillar-icon">
            <!-- users icon -->
            <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <h3 class="pillar-title" style="color:var(--gold);">Impact by Architecture</h3>
          <p class="pillar-body">Impact is embedded in our credit agreements &mdash; not reported as a post-hoc narrative. Borrowing base definitions, covenant packages, and reporting requirements are all tied to inclusion metrics. Every loan disbursed by every borrower is traceable to a real outcome.</p>
        </div>

        <div class="card">
          <div class="pillar-icon">
            <!-- globe icon -->
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          </div>
          <h3 class="pillar-title" style="color:var(--gold);">Cross-Border Intelligence</h3>
          <p class="pillar-body">Our institutional knowledge spans Nigeria's capital markets, West Africa's regulatory environment, and the Canadian and international investor landscape. This dual-axis perspective &mdash; local depth and global reach &mdash; is how we source, structure, and distribute deals that others cannot access.</p>
        </div>

        <div class="card">
          <div class="pillar-icon">
            <!-- zap icon -->
            <svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </div>
          <h3 class="pillar-title" style="color:var(--gold);">Blended Finance Architecture</h3>
          <p class="pillar-body">By aligning with DFI co-investors &mdash; IFC, FMO, Proparco, and development banks &mdash; we construct capital stacks where concessional first-loss tranches absorb risk and enhance risk-adjusted returns for commercial capital. Impact arbitrage is a return strategy, not a constraint.</p>
        </div>

        <div class="card">
          <div class="pillar-icon">
            <!-- shield icon -->
            <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3 class="pillar-title" style="color:var(--gold);">Institutional-Grade Governance</h3>
          <p class="pillar-body">Our fund vehicles, reporting frameworks, and credit processes are designed to institutional standards &mdash; GIIN IRIS+ impact measurement, 2X Challenge gender lens criteria, LMA-compliant documentation, and quarterly financial reporting.</p>
        </div>

        <div class="card">
          <div class="pillar-icon">
            <!-- refresh-cw icon -->
            <svg viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
          </div>
          <h3 class="pillar-title" style="color:var(--gold);">Recycling &amp; Compounding</h3>
          <p class="pillar-body">Short-tenor debt facilities &mdash; 12 to 36 months &mdash; allow capital to be recycled two to three times over a fund life. This compounding effect amplifies impact and returns simultaneously. A $5M warehouse line deployed twice generates $10M in credit access from a single allocation.</p>
        </div>

      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-section section-dark">
    <div class="container">
      <div class="cta-row">
        <div>
          <h2 class="cta-heading" style="color:hsl(45,30%,96%);">
            Ready to deploy <em style="color:var(--gold);">alongside us?</em>
          </h2>
          <p class="cta-sub" style="color:hsl(45,12%,58%);">
            We work with institutional investors, family offices, and development finance institutions
            seeking risk-adjusted exposure to Africa's private credit opportunity.
          </p>
        </div>
        <div class="cta-btns">
          <a href="index.html#contact" class="btn-gold">Investor Enquiry</a>
          <a href="what-we-do.html" class="btn-outline">What We Do &rarr;</a>
        </div>
      </div>
    </div>
  </section>
`;

// ---------------------------------------------------------------------------
// investment-thesis.html
// ---------------------------------------------------------------------------

const thesisBody = `
  <!-- Inner Hero -->
  <section class="inner-hero" style="background:var(--hero-bg);padding-top:140px;padding-bottom:90px;">
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 10% 70%,hsla(226,55%,30%,0.38) 0%,transparent 55%),radial-gradient(ellipse at 90% 20%,hsla(43,52%,30%,0.1) 0%,transparent 50%);pointer-events:none;"></div>
    <div class="container" style="position:relative;z-index:10;">
      <a href="index.html" class="back-link">&larr; Back</a>

      <div class="inner-overline">
        <div class="inner-overline-rule"></div>
        <span class="inner-overline-text">Investment Thesis</span>
      </div>

      <h1 class="inner-hero-heading">
        Financial Inclusion Is the <em>Master Vertical</em>
      </h1>
    </div>
  </section>

  <!-- Core thesis statement -->
  <section class="intro-strip">
    <div class="container">
      <div style="display:grid;grid-template-columns:5fr 7fr;gap:3rem;align-items:start;">
        <div>
          <p class="intro-pull">
            Every major impact and return theme in African private credit flows through the financial inclusion thesis.
          </p>
        </div>
        <div>
          <p class="section-body">
            We do not need to be a generalist to be diversified. We need to be a specialist in the right place.
            Africa's structural credit gap is not a temporary dislocation &mdash; it is the operating environment.
            Our thesis is built for it.
          </p>
          <div class="attr-row">
            <div class="attr-item"><div class="attr-rule"></div><span class="attr-label">Specialist Focus</span></div>
            <div class="attr-item"><div class="attr-rule"></div><span class="attr-label">Structural Opportunity</span></div>
            <div class="attr-item"><div class="attr-rule"></div><span class="attr-label">Diversified Exposure</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Investment Verticals -->
  <section class="section-lg" style="background:var(--background);">
    <div class="container">
      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:3.5rem;">
        <div style="width:2rem;height:1px;background:rgba(210,175,100,0.5);"></div>
        <span style="font-family:'Inter',sans-serif;font-size:0.62rem;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">Investment Verticals</span>
      </div>

      <div class="grid-2">

        <div class="vertical-card">
          <span class="vertical-card-num">01</span>
          <span class="vertical-tag" style="color:hsl(226,72%,60%);background:hsla(226,72%,14%,0.08);border:1px solid hsla(226,72%,60%,0.19);">Core</span>
          <h3 class="vertical-title">Fintech &amp; Digital Lending Infrastructure</h3>
          <p class="vertical-body">Warehouse lines, working capital revolvers, and term loans to fintech lenders and digital credit platforms. Every $1M in debt capital enables 500&ndash;2,000 new loans to underserved borrowers. This is the engine of the thesis.</p>
        </div>

        <div class="vertical-card">
          <span class="vertical-card-num">02</span>
          <span class="vertical-tag" style="color:var(--gold);background:hsla(43,52%,55%,0.08);border:1px solid hsla(43,52%,55%,0.19);">Cross-Cutting</span>
          <h3 class="vertical-title">Gender Lens Investing</h3>
          <p class="vertical-body">Women represent 55% of the global unbanked. Closing the gender credit gap is financial inclusion &mdash; executed with a gender lens. Facilities to women-led institutions and 2X Challenge-qualifying borrowers unlock DFI concessional capital and represent a systematically underpriced segment.</p>
        </div>

        <div class="vertical-card">
          <span class="vertical-card-num">03</span>
          <span class="vertical-tag" style="color:hsl(158,40%,45%);background:hsla(158,40%,45%,0.08);border:1px solid hsla(158,40%,45%,0.19);">Adjacent</span>
          <h3 class="vertical-title">Climate &amp; Energy Transition</h3>
          <p class="vertical-body">Pay-as-you-go solar, mini-grids, and e-mobility are delivered via mobile-money-enabled micropayments &mdash; a fintech model at its core. Clean energy access and financial inclusion are the same transaction. 600 million Africans without electricity represent both a climate imperative and a credit market.</p>
        </div>

        <div class="vertical-card">
          <span class="vertical-card-num">04</span>
          <span class="vertical-tag" style="color:hsl(158,40%,45%);background:hsla(158,40%,45%,0.08);border:1px solid hsla(158,40%,45%,0.19);">Adjacent</span>
          <h3 class="vertical-title">Agricultural Finance</h3>
          <p class="vertical-body">80 million African farmers receive agricultural payments in cash. Digitising agricultural supply chains via agri-fintech is the next frontier of inclusion &mdash; and a large, underserved credit market. Supply chain finance facilities to agri-fintechs generate inclusion at scale through every digital payment made to a smallholder farmer.</p>
        </div>

      </div>
    </div>
  </section>

  <!-- PGI Fund -->
  <section style="background:var(--hero-bg);border-top:1px solid rgba(200,185,150,0.1);border-bottom:1px solid rgba(200,185,150,0.1);">
    <div class="container" style="padding-top:5rem;padding-bottom:5rem;">
      <div class="grid-2">
        <div>
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:2rem;">
            <div style="width:2rem;height:1px;background:rgba(210,175,100,0.6);"></div>
            <span style="font-family:'Inter',sans-serif;font-size:0.62rem;font-weight:600;letter-spacing:0.22em;text-transform:uppercase;color:var(--gold);">Investment Management</span>
          </div>
          <h2 style="font-family:'Playfair Display',serif;font-weight:400;font-size:clamp(2rem,3.5vw,3.2rem);line-height:1.1;color:hsl(45,30%,96%);margin-bottom:1.5rem;">
            The Investment Vehicle: <em style="color:var(--gold);">PGI Fund</em>
          </h2>
          <p style="font-family:'Inter',sans-serif;font-size:0.9rem;line-height:1.82;color:hsl(45,15%,68%);margin-bottom:1.25rem;max-width:520px;">
            PGI Fund is Pangea's alternative investment management platform &mdash; a private credit vehicle designed to give institutional investors structured, governed access to Africa's financial inclusion opportunity. Built to the standards of international capital markets, anchored in Nigeria, and connected to Canadian and global investor networks.
          </p>
          <p style="font-family:'Inter',sans-serif;font-size:0.78rem;line-height:1.7;color:hsl(45,12%,45%);max-width:480px;font-style:italic;">
            PGI Fund operates as a separate investment management entity. For investment terms, fund structure, and investor enquiries, please visit pgi.fund directly.
          </p>
        </div>
        <div style="display:flex;justify-content:flex-end;align-items:center;">
          <div class="pgi-fund-card">
            <p class="pgi-fund-name">pgi.fund</p>
            <div class="pgi-fund-tags">
              <span class="pgi-fund-tag">Alternative Investments</span>
              <span class="pgi-fund-tag">Private Credit Platform</span>
              <span class="pgi-fund-tag">Africa Financial Inclusion</span>
            </div>
            <a href="https://pgi.fund" target="_blank" rel="noopener noreferrer" class="btn-gold" style="font-size:0.72rem;letter-spacing:0.12em;">
              Visit PGI Fund &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- The Market -->
  <section class="section-dark" style="border-top:1px solid rgba(200,185,150,0.1);">
    <div class="container">
      <div class="grid-2">
        <!-- Left -->
        <div>
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:2rem;">
            <div style="width:2rem;height:1px;background:rgba(210,175,100,0.5);"></div>
            <span style="font-family:'Inter',sans-serif;font-size:0.62rem;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">The Market</span>
          </div>
          <h2 style="font-family:'Playfair Display',serif;font-weight:400;font-size:clamp(2rem,3.5vw,3.2rem);line-height:1.12;color:hsl(45,30%,96%);margin-bottom:2.5rem;">
            Nigeria First.<br>
            <em style="color:var(--gold);">West Africa Next.</em><br>
            Pan-African by Design.
          </h2>
          <p style="font-family:'Inter',sans-serif;font-size:0.875rem;line-height:1.82;color:hsl(45,15%,65%);margin-bottom:1.5rem;">
            Nigeria is the largest economy in Africa, home to one-third of the continent's entire fintech market, and the most data-rich financial inclusion environment on the continent. It is also one of the most dramatically undercredited economies relative to its size and GDP. This combination &mdash; enormous population, capital-hungry fintechs, and structural bank underserving &mdash; is precisely the environment where structured private credit generates both superior returns and measurable impact.
          </p>
          <p style="font-family:'Inter',sans-serif;font-size:0.875rem;line-height:1.82;color:hsl(45,15%,65%);margin-bottom:1.5rem;">
            Our West Africa anchor reflects a deliberate sequencing strategy. We build deep expertise, relationships, and track record in Nigeria before expanding into neighbouring markets. The regulatory frameworks, fintech ecosystems, and institutional networks are increasingly aligned across ECOWAS &mdash; our Nigeria foundation is the natural launchpad.
          </p>
          <p style="font-family:'Inter',sans-serif;font-size:0.875rem;line-height:1.82;color:hsl(45,15%,65%);">
            And the opportunity is not closing. The $330B structural credit gap across Africa grows with every new fintech that scales, every new smartphone that connects, every new mobile money account that is opened. This is a decade-long investment thesis, not a fleeting window.
          </p>
        </div>

        <!-- Right — market stats -->
        <div>
          <div style="padding:1.5rem 1.75rem;border-left:2px solid rgba(210,175,100,0.4);background:hsla(226,72%,16%,0.04);margin-bottom:0;">
            <p style="font-family:'Playfair Display',serif;font-size:clamp(1.8rem,3vw,2.4rem);font-weight:400;color:hsl(45,30%,96%);line-height:1.1;margin-bottom:0.5rem;">$9B</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.8rem;color:hsl(45,15%,68%);line-height:1.6;margin-bottom:0.4rem;">Unmet SME credit demand &mdash; Nigeria alone</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.65rem;letter-spacing:0.06em;color:hsl(45,12%,45%);font-style:italic;">IFC, 2022</p>
          </div>
          <div style="padding:1.5rem 1.75rem;border-left:2px solid rgba(210,175,100,0.4);background:hsla(226,72%,16%,0.04);">
            <p style="font-family:'Playfair Display',serif;font-size:clamp(1.8rem,3vw,2.4rem);font-weight:400;color:hsl(45,30%,96%);line-height:1.1;margin-bottom:0.5rem;">1,000+</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.8rem;color:hsl(45,15%,68%);line-height:1.6;margin-bottom:0.4rem;">Fintech companies operating in Africa &mdash; nearly tripled since 2020</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.65rem;letter-spacing:0.06em;color:hsl(45,12%,45%);font-style:italic;">European Investment Bank, 2024</p>
          </div>
          <div style="padding:1.5rem 1.75rem;border-left:2px solid rgba(210,175,100,0.4);background:hsla(226,72%,16%,0.04);">
            <p style="font-family:'Playfair Display',serif;font-size:clamp(1.8rem,3vw,2.4rem);font-weight:400;color:hsl(45,30%,96%);line-height:1.1;margin-bottom:0.5rem;">$65B</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.8rem;color:hsl(45,15%,68%);line-height:1.6;margin-bottom:0.4rem;">Projected Africa fintech revenue by 2030 &mdash; 13x growth from today</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.65rem;letter-spacing:0.06em;color:hsl(45,12%,45%);font-style:italic;">McKinsey &amp; Company</p>
          </div>
          <div style="padding:1.5rem 1.75rem;border-left:2px solid rgba(210,175,100,0.4);background:hsla(226,72%,16%,0.04);">
            <p style="font-family:'Playfair Display',serif;font-size:clamp(1.8rem,3vw,2.4rem);font-weight:400;color:hsl(45,30%,96%);line-height:1.1;margin-bottom:0.5rem;">475M</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.8rem;color:hsl(45,15%,68%);line-height:1.6;margin-bottom:0.4rem;">African mobile internet users by 2025 &mdash; expanding addressable market for our borrowers</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.65rem;letter-spacing:0.06em;color:hsl(45,12%,45%);font-style:italic;">GSMA, 2024</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-section-light section" style="padding:5rem 0;">
    <div class="container">
      <div class="cta-row">
        <div>
          <h2 class="cta-heading" style="color:var(--foreground);">
            Understand how we <em style="color:var(--gold);">structure the opportunity</em>
          </h2>
          <p class="cta-sub" style="color:var(--muted-fg);">
            Our approach translates this thesis into institutional-grade credit instruments.
          </p>
        </div>
        <div class="cta-btns">
          <a href="our-approach.html" class="btn-gold">Our Approach</a>
          <a href="index.html#contact" class="btn-outline" style="color:var(--muted-fg);border-color:var(--border);">Investor Enquiry &rarr;</a>
        </div>
      </div>
    </div>
  </section>
`;

// ---------------------------------------------------------------------------
// Build the ZIP
// ---------------------------------------------------------------------------

async function buildZip() {
  console.log("Building Pangea Global website ZIP...");

  const zip = new JSZip();

  // HTML files
  zip.file(
    "index.html",
    htmlPage({ title: "Home", activeNav: "", bodyContent: indexBody })
  );
  zip.file(
    "what-we-do.html",
    htmlPage({ title: "What We Do", activeNav: "What We Do", bodyContent: wwdBody })
  );
  zip.file(
    "our-approach.html",
    htmlPage({ title: "Our Approach", activeNav: "Approach", bodyContent: approachBody })
  );
  zip.file(
    "investment-thesis.html",
    htmlPage({ title: "Investment Thesis", activeNav: "Thesis", bodyContent: thesisBody })
  );

  // CSS
  zip.file("css/style.css", sharedCSS);

  // Images — read as binary
  const imageFiles = [
    "pgi-logo.png",
    "toronto.jpg",
    "nairobi.jpg",
    "lagos.jpg",
    "our-approach-image.png",
    "wwd-barriers.png",
    "wwd-services.png",
    "wwd-stats.png",
    "thesis-image1.png",
    "thesis-image2.png",
    "thesis-pgi-fund.png",
    "favicon.ico",
  ];

  for (const imgFile of imageFiles) {
    const imgPath = join(IMAGES_SRC, imgFile);
    if (existsSync(imgPath)) {
      const buf = readFileSync(imgPath);
      zip.file(`images/${imgFile}`, buf);
      console.log(`  Added image: ${imgFile} (${(buf.length / 1024).toFixed(0)} KB)`);
    } else {
      console.warn(`  WARN: image not found — ${imgPath}`);
    }
  }

  // Generate ZIP
  const zipBuffer = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });

  writeFileSync(OUT_PATH, zipBuffer);
  console.log(`\nZIP written to: ${OUT_PATH}`);
  console.log(`ZIP size: ${(zipBuffer.length / 1024 / 1024).toFixed(2)} MB`);
}

buildZip().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
