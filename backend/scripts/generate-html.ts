import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

const WEBAPP_PUBLIC = join(process.cwd(), "..", "webapp", "public");
const BACKEND_PUBLIC = join(process.cwd(), "public");

function imgBase64(filename: string): string {
  const ext = filename.split(".").pop()!.toLowerCase();
  const mime = ext === "jpg" || ext === "jpeg" ? "image/jpeg" : ext === "png" ? "image/png" : "image/x-icon";
  const filePath = join(WEBAPP_PUBLIC, filename);
  if (!existsSync(filePath)) {
    console.warn(`  MISSING: ${filename}`);
    return "";
  }
  const buf = readFileSync(filePath);
  const b64 = buf.toString("base64");
  console.log(`  Embedded ${filename} (${(buf.length / 1024).toFixed(0)} KB)`);
  return `data:${mime};base64,${b64}`;
}

console.log("Loading images...");
const LOGO = imgBase64("pgi-logo.png");
const TORONTO = imgBase64("toronto.jpg");
const NAIROBI = imgBase64("nairobi.jpg");
const LAGOS = imgBase64("lagos.jpg");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pangea Global Investments — Africa Financial Inclusion Platform</title>
  <meta name="description" content="Pangea Global Investments is an Africa-focused financial inclusion platform deploying structured private capital into fintechs and entrepreneurs building formal financial access across the continent." />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&family=Lora:ital,wght@0,400;0,500;1,400;1,500&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }

    :root {
      --bg:           hsl(220,30%,97%);
      --fg:           hsl(226,60%,10%);
      --card:         #fff;
      --primary:      hsl(226,72%,18%);
      --primary-fg:   #fff;
      --muted-fg:     hsl(220,15%,48%);
      --border:       hsl(220,18%,88%);
      --gold:         hsl(43,52%,55%);
      --gold-light:   hsl(43,62%,65%);
      --hero-bg:      hsl(226,72%,14%);
      --surface:      hsl(220,22%,95%);
      --secondary:    hsl(220,25%,93%);
    }

    body {
      font-family: 'Inter', sans-serif;
      font-weight: 400;
      background: var(--bg);
      color: var(--fg);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    h1,h2,h3,h4,h5 { font-family: 'Playfair Display', serif; font-weight: 400; }
    a { text-decoration: none; color: inherit; }
    button { cursor: pointer; }

    .container { max-width: 1280px; margin: 0 auto; padding: 0 3rem; }
    .inner { max-width: 1280px; margin: 0 auto; padding: 0 3rem; }
    @media(max-width:768px){ .container, .inner { padding: 0 1.5rem; } }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: rgba(27,49,120,0.3); border-radius: 3px; }

    /* Page system */
    .page { display: none; }
    .page.active { display: block; }

    /* Navigation */
    nav.site-nav {
      position: fixed; top:0; left:0; right:0; z-index:999;
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
      height: 72px;
    }
    nav.site-nav .inner {
      height:72px; display:flex; align-items:center; justify-content:space-between;
      position:relative;
    }
    .nav-logo {
      display:flex; align-items:center; gap:0.75rem; background:none; border:none; cursor:pointer;
    }
    .nav-logo img { width:48px; height:48px; object-fit:contain; }
    .nav-logo .brand { font-family:'Playfair Display',serif; font-size:0.95rem; font-weight:500; color:var(--fg); letter-spacing:0.01em; display:block; }
    .nav-logo .sub { font-family:'Inter',sans-serif; font-size:0.58rem; letter-spacing:0.16em; text-transform:uppercase; color:var(--muted-fg); display:block; }
    .nav-links { display:flex; align-items:center; gap:2rem; position:absolute; left:50%; transform:translateX(-50%); }
    @media(max-width:768px){ .nav-links { display:none; } }
    .nav-link {
      font-family:'Inter',sans-serif; font-size:0.82rem; font-weight:500;
      color:var(--muted-fg); background:none; border:none; cursor:pointer;
      transition:color 0.2s; padding:0; position:relative;
    }
    .nav-link::after {
      content:''; position:absolute; bottom:-3px; left:0;
      width:0; height:1.5px; background:var(--primary); transition:width 0.25s ease;
    }
    .nav-link:hover::after { width:100%; }
    .nav-link:hover { color:var(--fg); }
    .nav-cta {
      font-family:'Inter',sans-serif; font-size:0.72rem; font-weight:600;
      letter-spacing:0.12em; text-transform:uppercase;
      padding:0.6rem 1.25rem; background:var(--primary); color:#fff;
      border:none; border-radius:2px; cursor:pointer; transition:background 0.2s;
    }
    .nav-cta:hover { background:hsl(226,55%,26%); }

    /* Labels */
    .label-overline { font-family:'Inter',sans-serif; font-size:0.68rem; font-weight:600; letter-spacing:0.18em; text-transform:uppercase; color:var(--primary); }
    .label-gold { font-family:'Inter',sans-serif; font-size:0.62rem; font-weight:600; letter-spacing:0.22em; text-transform:uppercase; color:var(--gold); }
    .rule-navy { width:2.5rem; height:2px; background:var(--primary); border-radius:1px; margin-bottom:1.75rem; }
    .rule-gold  { width:2rem; height:1px; background:rgba(187,152,84,0.6); margin-bottom:1.75rem; }

    .back-link {
      display:inline-flex; align-items:center; gap:0.4rem;
      font-family:'Inter',sans-serif; font-size:0.72rem;
      letter-spacing:0.12em; text-transform:uppercase;
      color:hsl(45,15%,55%); background:none; border:none; cursor:pointer;
      transition:color 0.2s; margin-bottom:2.5rem;
    }
    .back-link:hover { color:var(--gold); }

    /* Hero sections */
    .hero-dark {
      background:var(--hero-bg);
      padding-top:120px; padding-bottom:80px;
      position:relative; overflow:hidden;
    }
    .hero-dark .glow {
      position:absolute; inset:0; pointer-events:none;
      background:radial-gradient(ellipse at 15% 60%, rgba(60,90,180,0.35) 0%, transparent 55%),
                 radial-gradient(ellipse at 85% 20%, rgba(187,152,84,0.12) 0%, transparent 50%);
    }
    .hero-content { position:relative; z-index:10; }

    /* HOME Hero */
    .hero-home {
      position:relative; overflow:hidden; min-height: 75vh;
    }
    .hero-slide-bg {
      position:absolute; inset:0; background-size:cover; background-position:center;
      transition:opacity 0.5s ease;
    }
    .hero-overlay {
      position:absolute; inset:0; z-index:1;
      background:linear-gradient(to right, rgba(10,18,48,0.92) 0%, rgba(10,18,48,0.65) 55%, rgba(10,18,48,0.38) 100%);
    }
    .hero-overlay-abstract {
      position:absolute; inset:0; z-index:1;
      background:radial-gradient(ellipse at 20% 50%, rgba(60,90,180,0.3) 0%, transparent 60%),
                 radial-gradient(ellipse at 80% 80%, rgba(10,18,48,0.5) 0%, transparent 50%);
    }
    .hero-africa-svg {
      position:absolute; right:3%; top:50%; transform:translateY(-50%);
      width:clamp(180px,22vw,300px); height:auto; opacity:0.12; pointer-events:none; z-index:2;
    }

    /* Hero slide content */
    .hero-slide-content {
      position:relative; z-index:10;
      max-width:1280px; margin:0 auto; padding:0 3rem;
      padding-top:130px; padding-bottom:48px;
    }
    @media(max-width:768px){ .hero-slide-content { padding: 110px 1.5rem 40px; } }

    .slide-overline { display:flex; align-items:center; gap:0.75rem; margin-bottom:2.5rem; }
    .slide-overline-bar { width:2rem; height:1px; background:rgba(187,152,84,0.7); }
    .slide-overline-text { font-family:'Inter',sans-serif; font-size:0.65rem; letter-spacing:0.2em; text-transform:uppercase; color:var(--gold); }

    .h1-hero {
      font-family:'Playfair Display',serif; font-weight:400;
      font-size:clamp(2.8rem,6vw,5.5rem); letter-spacing:-0.01em; line-height:1.08;
      color:hsl(45,30%,96%); margin-bottom:2rem;
    }
    .slide-rule { width:2.5rem; height:2px; background:rgba(187,152,84,0.6); margin-bottom:1.5rem; }
    .slide-body {
      font-family:'Inter',sans-serif; font-size:clamp(0.88rem,1.3vw,1rem);
      font-weight:300; line-height:1.72; max-width:520px;
      color:hsl(45,15%,78%); margin-bottom:2.5rem;
    }

    /* Carousel controls */
    .carousel-controls { display:flex; align-items:center; gap:1.5rem; margin-top:3rem; }
    .carousel-arrows { display:flex; gap:0.25rem; }
    .carousel-arrow {
      width:2.75rem; height:2.75rem; border-radius:4px;
      border:1px solid rgba(200,180,130,0.2);
      background:rgba(20,35,90,0.5);
      color:hsl(45,20%,65%);
      display:flex; align-items:center; justify-content:center;
      cursor:pointer; transition:all 0.2s;
    }
    .carousel-arrow:hover { background:rgba(30,50,120,0.7); border-color:rgba(187,152,84,0.4); color:var(--gold); }
    .carousel-arrow svg { width:16px; height:16px; stroke:currentColor; fill:none; stroke-width:2; }

    .carousel-tabs { display:flex; align-items:center; }
    .carousel-tab {
      display:flex; flex-direction:column; align-items:center; gap:0.4rem;
      padding:0 0.75rem; background:none; border:none; cursor:pointer;
    }
    .carousel-tab-bar { height:2px; border-radius:1px; min-width:2.5rem; transition:background 0.3s, transform 0.3s; }
    .carousel-tab-bar.active { background:var(--gold); transform:scaleY(1.5); transform-origin:bottom; }
    .carousel-tab-bar.inactive { background:rgba(200,180,130,0.22); }
    .carousel-tab-label {
      font-family:'Inter',sans-serif; font-size:0.6rem; letter-spacing:0.12em; text-transform:uppercase;
      transition:color 0.3s;
    }
    .carousel-tab-label.active { color:var(--gold); font-weight:600; }
    .carousel-tab-label.inactive { color:hsl(45,15%,48%); }
    .carousel-counter { font-family:'Inter',sans-serif; font-size:0.68rem; color:hsl(45,15%,45%); letter-spacing:0.06em; margin-left:auto; }
    .carousel-counter .current { color:hsl(45,30%,72%); font-weight:500; }

    /* Stats bar */
    .stats-bar {
      background:rgba(14,22,60,0.85);
      border-top:1px solid rgba(200,180,130,0.15);
      position:relative; z-index:10;
    }
    .stats-bar-inner { display:grid; grid-template-columns:repeat(4,1fr); max-width:1280px; margin:0 auto; padding:0 3rem; }
    @media(max-width:768px){ .stats-bar-inner { grid-template-columns:repeat(2,1fr); padding:0 1.5rem; } }
    .stat-bar-item { padding:1.75rem 2rem 1.75rem 0; border-right:1px solid rgba(200,180,130,0.12); }
    .stat-bar-item:last-child { border-right:none; }
    .stat-bar-value { font-family:'Playfair Display',serif; font-size:clamp(1.5rem,2.5vw,2rem); font-weight:400; color:hsl(45,30%,95%); line-height:1.1; margin-bottom:0.35rem; }
    .stat-bar-label { font-family:'Inter',sans-serif; font-size:0.68rem; color:hsl(45,12%,58%); line-height:1.5; }

    /* Buttons */
    .btn-gold { display:inline-block; font-family:'Inter',sans-serif; font-size:0.8rem; font-weight:600; letter-spacing:0.06em; text-transform:uppercase; padding:0.875rem 1.75rem; background:var(--gold); color:hsl(45,20%,12%); border:none; border-radius:2px; cursor:pointer; transition:background 0.25s; }
    .btn-gold:hover { background:var(--gold-light); }
    .btn-outline-light { display:inline-block; font-family:'Inter',sans-serif; font-size:0.8rem; font-weight:400; letter-spacing:0.04em; padding:0.875rem 1.75rem; background:transparent; color:hsl(45,20%,78%); border:1.5px solid rgba(200,180,130,0.35); border-radius:2px; cursor:pointer; transition:all 0.25s; }
    .btn-outline-light:hover { border-color:rgba(200,180,130,0.6); color:hsl(45,30%,95%); }
    .btn-outline-dark { display:inline-block; font-family:'Inter',sans-serif; font-size:0.8rem; font-weight:400; letter-spacing:0.04em; padding:0.875rem 1.75rem; background:transparent; color:var(--muted-fg); border:1.5px solid var(--border); border-radius:2px; cursor:pointer; transition:all 0.25s; }
    .btn-outline-dark:hover { border-color:rgba(40,70,180,0.4); color:var(--fg); }
    .btn-primary { display:inline-block; font-family:'Inter',sans-serif; font-size:0.78rem; font-weight:600; letter-spacing:0.1em; text-transform:uppercase; padding:0.875rem 1.5rem; background:var(--primary); color:#fff; border:none; border-radius:0.375rem; cursor:pointer; transition:background 0.2s; width:100%; }
    .btn-primary:hover { background:hsl(226,80%,10%); }
    .flex-btns { display:flex; gap:1rem; flex-wrap:wrap; align-items:center; }

    /* Section spacing */
    .section-light { background:var(--bg); padding:6rem 0; }
    .section-surface { background:var(--surface); padding:6rem 0; }
    .section-dark { background:var(--hero-bg); padding:6rem 0; }

    /* Pull quote */
    .pull-quote { font-family:'Lora',serif; font-style:italic; }

    /* Pangea card */
    .pangea-card { background:var(--card); border:1px solid var(--border); border-radius:6px; transition:box-shadow 0.3s, transform 0.3s; }
    .pangea-card:hover { box-shadow:0 8px 32px rgba(27,49,120,0.08); transform:translateY(-2px); }

    /* Stat cards (problem section) */
    .stat-card { background:var(--card); border:1px solid var(--border); border-left:3px solid var(--primary); border-radius:6px; padding:2rem 2rem 2rem 1.75rem; }
    .stat-card .num { font-family:'Playfair Display',serif; font-size:clamp(2.5rem,5vw,3.75rem); font-weight:500; line-height:1; letter-spacing:-0.02em; color:var(--primary); }
    .stat-card .lbl { font-family:'Inter',sans-serif; font-size:0.875rem; font-weight:500; color:var(--fg); margin-top:0.75rem; }
    .stat-card .sub { font-family:'Inter',sans-serif; font-size:0.78rem; color:var(--muted-fg); margin-top:0.25rem; }

    /* Quote boxes */
    .quote-box { position:relative; border:1px solid var(--border); padding:3.5rem 4rem; text-align:center; }
    .quote-box .corner { position:absolute; width:1.5rem; height:1.5rem; }
    .quote-box .corner.tl { top:0; left:0; border-top:2px solid var(--primary); border-left:2px solid var(--primary); }
    .quote-box .corner.tr { top:0; right:0; border-top:2px solid var(--primary); border-right:2px solid var(--primary); }
    .quote-box .corner.bl { bottom:0; left:0; border-bottom:2px solid var(--primary); border-left:2px solid var(--primary); }
    .quote-box .corner.br { bottom:0; right:0; border-bottom:2px solid var(--primary); border-right:2px solid var(--primary); }
    @media(max-width:600px){ .quote-box { padding:2.5rem 2rem; } }

    .quote-box-gold { position:relative; border:1px solid rgba(187,152,84,0.22); background:rgba(14,22,60,0.6); padding:3rem 2.5rem; text-align:center; }
    .quote-box-gold .corner { position:absolute; width:1.5rem; height:1.5rem; }
    .quote-box-gold .corner.tl { top:0; left:0; border-top:1.5px solid rgba(187,152,84,0.55); border-left:1.5px solid rgba(187,152,84,0.55); }
    .quote-box-gold .corner.tr { top:0; right:0; border-top:1.5px solid rgba(187,152,84,0.55); border-right:1.5px solid rgba(187,152,84,0.55); }
    .quote-box-gold .corner.bl { bottom:0; left:0; border-bottom:1.5px solid rgba(187,152,84,0.55); border-left:1.5px solid rgba(187,152,84,0.55); }
    .quote-box-gold .corner.br { bottom:0; right:0; border-bottom:1.5px solid rgba(187,152,84,0.55); border-right:1.5px solid rgba(187,152,84,0.55); }

    /* Sector cards */
    .sector-grid { display:grid; grid-template-columns:1fr 1fr; background:hsl(226,55%,18%); border:1px solid rgba(80,110,200,0.5); gap:1px; margin-bottom:5rem; }
    @media(max-width:700px){ .sector-grid { grid-template-columns:1fr; } }
    .sector-card { background:rgba(24,42,110,0.55); padding:2.5rem; transition:background 0.3s; }
    .sector-card:hover { background:rgba(30,52,128,0.75); }
    .sector-num { font-family:'Inter',sans-serif; font-size:0.7rem; font-weight:600; letter-spacing:0.22em; color:var(--gold); margin-bottom:1.25rem; }
    .sector-title { font-family:'Playfair Display',serif; font-size:clamp(1.25rem,2vw,1.6rem); color:hsl(45,30%,93%); margin-bottom:0.75rem; line-height:1.2; }
    .sector-body { font-family:'Inter',sans-serif; font-size:0.84rem; line-height:1.75; color:hsl(226,15%,65%); }

    /* Premium rows */
    .premium-row { display:grid; grid-template-columns:1fr 2fr; gap:2rem; padding:2rem 0; border-bottom:1px solid var(--border); transition:all 0.25s; }
    @media(max-width:700px){ .premium-row { grid-template-columns:1fr; } }
    .premium-row:hover { background:var(--surface); padding-left:1.5rem; padding-right:1.5rem; margin-left:-1.5rem; margin-right:-1.5rem; }

    /* Services grid */
    .services-grid { display:grid; grid-template-columns:1fr 1fr; border:1px solid var(--border); }
    @media(max-width:700px){ .services-grid { grid-template-columns:1fr; } }
    .service-card { padding:2.5rem; background:var(--card); transition:background 0.3s; }
    .service-card:hover { background:var(--secondary); }
    .service-card:nth-child(odd) { border-right:1px solid var(--border); }
    .service-card:nth-child(1), .service-card:nth-child(2) { border-bottom:1px solid var(--border); }
    .service-num { font-family:'Inter',sans-serif; font-size:2rem; font-weight:300; color:rgba(27,49,120,0.15); line-height:1; margin-bottom:1.25rem; letter-spacing:-0.02em; }
    .service-title { font-family:'Playfair Display',serif; font-size:1.35rem; color:var(--fg); margin-bottom:0.85rem; line-height:1.2; }
    .service-body { font-family:'Inter',sans-serif; font-size:0.85rem; line-height:1.75; color:var(--muted-fg); }

    /* Credit grid (What We Do problem section) */
    .credit-grid { display:grid; grid-template-columns:1fr 1fr 1fr; border:1px solid var(--border); }
    @media(max-width:900px){ .credit-grid { grid-template-columns:1fr; } }
    .credit-col { border-right:1px solid var(--border); }
    .credit-col:last-child { border-right:none; }
    .credit-stat { padding:1.5rem; background:var(--card); transition:background 0.3s; border-bottom:1px solid var(--border); }
    .credit-stat:last-child { border-bottom:none; }
    .credit-stat:hover { background:var(--secondary); }
    .credit-stat .val { font-family:'Playfair Display',serif; font-size:clamp(1.4rem,2.5vw,2rem); font-weight:400; color:var(--primary); line-height:1; margin-bottom:0.5rem; }
    .credit-stat .lbl { font-family:'Inter',sans-serif; font-size:0.72rem; font-weight:500; color:var(--fg); line-height:1.5; margin-bottom:0.3rem; }
    .credit-stat .src { font-family:'Inter',sans-serif; font-size:0.58rem; color:var(--muted-fg); letter-spacing:0.06em; text-transform:uppercase; }
    .barriers-col { background:var(--hero-bg); }
    .barrier-item { padding:1.5rem; border-bottom:1px solid rgba(200,180,130,0.12); display:flex; gap:1rem; transition:background 0.3s; }
    .barrier-item:last-child { border-bottom:none; }
    .barrier-item:hover { background:rgba(30,52,128,0.6); }
    .barrier-num { flex-shrink:0; width:1.75rem; height:1.75rem; border:1px solid rgba(187,152,84,0.4); border-radius:0.25rem; display:flex; align-items:center; justify-content:center; font-family:'Inter',sans-serif; font-size:0.58rem; font-weight:600; color:var(--gold); margin-top:2px; }
    .barrier-title { font-family:'Playfair Display',serif; font-size:0.95rem; color:hsl(45,30%,93%); margin-bottom:0.35rem; line-height:1.3; }
    .barrier-body { font-family:'Inter',sans-serif; font-size:0.75rem; line-height:1.68; color:hsl(45,12%,58%); }

    /* Pillar cards */
    .pillar-grid { display:grid; grid-template-columns:1fr 1fr 1fr; gap:1.5rem; }
    @media(max-width:900px){ .pillar-grid { grid-template-columns:1fr 1fr; } }
    @media(max-width:600px){ .pillar-grid { grid-template-columns:1fr; } }
    .pillar-card { background:var(--card); border:1px solid var(--border); border-radius:2px; padding:2rem; display:flex; flex-direction:column; gap:1rem; }
    .pillar-icon { width:2.75rem; height:2.75rem; background:var(--hero-bg); border-radius:4px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
    .pillar-icon svg { width:16px; height:16px; stroke:var(--gold); stroke-width:1.5; fill:none; }
    .pillar-title { font-family:'Playfair Display',serif; font-size:1.1rem; color:var(--gold); line-height:1.3; }
    .pillar-body { font-family:'Inter',sans-serif; font-size:0.875rem; line-height:1.75; color:var(--muted-fg); }

    /* Vertical cards (Investment Thesis) */
    .vertical-grid { display:grid; grid-template-columns:1fr 1fr; gap:1.5rem; }
    @media(max-width:700px){ .vertical-grid { grid-template-columns:1fr; } }
    .vertical-card { background:var(--card); border:1px solid var(--border); border-radius:2px; padding:2rem; display:flex; flex-direction:column; gap:1rem; position:relative; }
    .vertical-num { position:absolute; top:1.25rem; right:1.5rem; font-family:'Playfair Display',serif; font-size:2.5rem; font-weight:400; color:var(--border); line-height:1; }
    .vertical-tag { display:inline-flex; align-self:flex-start; padding:0.2rem 0.6rem; border-radius:2px; font-family:'Inter',sans-serif; font-size:0.58rem; letter-spacing:0.14em; text-transform:uppercase; font-weight:600; }
    .vertical-title { font-family:'Playfair Display',serif; font-size:1.15rem; font-weight:400; line-height:1.35; color:var(--gold); padding-right:2rem; }
    .vertical-body { font-family:'Inter',sans-serif; font-size:0.875rem; line-height:1.78; color:var(--muted-fg); }

    /* Market stat */
    .market-stat { padding:1.5rem 1.75rem; border-left:2px solid rgba(187,152,84,0.4); background:rgba(27,49,120,0.04); }
    .market-stat .mv { font-family:'Playfair Display',serif; font-size:clamp(1.8rem,3vw,2.4rem); font-weight:400; color:hsl(45,30%,96%); line-height:1.1; margin-bottom:0.5rem; }
    .market-stat .ml { font-family:'Inter',sans-serif; font-size:0.8rem; color:hsl(45,15%,68%); line-height:1.6; margin-bottom:0.4rem; }
    .market-stat .ms { font-family:'Inter',sans-serif; font-size:0.65rem; letter-spacing:0.06em; color:hsl(45,12%,45%); font-style:italic; }

    /* PGI Fund card */
    .pgi-fund-card { border:1px solid rgba(187,152,84,0.3); border-radius:2px; padding:2.5rem 3rem; text-align:center; background:rgba(14,22,60,0.6); backdrop-filter:blur(8px); min-width:240px; }

    /* Contact form */
    .contact-input {
      display:block; width:100%; padding:0.7rem 0.875rem;
      font-family:'Inter',sans-serif; font-size:0.875rem; line-height:1.5;
      color:var(--fg); background:var(--card); border:1px solid var(--border);
      border-radius:0.375rem; outline:none; transition:border-color 0.2s, box-shadow 0.2s;
    }
    .contact-input:focus { border-color:var(--primary); box-shadow:0 0 0 3px rgba(27,49,120,0.1); }
    .contact-label { display:block; font-family:'Inter',sans-serif; font-size:0.72rem; font-weight:600; letter-spacing:0.1em; text-transform:uppercase; color:var(--muted-fg); margin-bottom:0.5rem; }
    .form-card { background:var(--card); border:1px solid var(--border); border-radius:0.5rem; padding:2.5rem; }

    /* Footer */
    footer.site-footer { background:var(--hero-bg); }
    .footer-brand { font-family:'Playfair Display',serif; font-weight:500; font-size:1.15rem; color:hsl(45,30%,96%); letter-spacing:0.01em; }
    .footer-head { font-family:'Inter',sans-serif; font-size:0.65rem; font-weight:600; letter-spacing:0.18em; text-transform:uppercase; color:hsl(45,30%,88%); margin-bottom:1.25rem; }
    .footer-link { font-family:'Inter',sans-serif; font-size:0.85rem; color:hsl(45,15%,70%); display:block; transition:color 0.2s; background:none; border:none; cursor:pointer; padding:0; text-align:left; margin-bottom:0.75rem; }
    .footer-link:hover { color:hsl(45,30%,95%); }
    .footer-grid { display:grid; grid-template-columns:1fr 1fr 1fr 1fr; gap:3rem; }
    @media(max-width:768px){ .footer-grid { grid-template-columns:1fr 1fr; gap:2rem; } }
    @media(max-width:480px){ .footer-grid { grid-template-columns:1fr; } }

    /* Approach pillars 3-col */
    .approach-pillars { background:var(--surface); padding:2.5rem 2rem; border-radius:0.5rem; margin-bottom:5rem; }
    .approach-pillar-grid { display:grid; grid-template-columns:1fr 1fr 1fr; gap:1.25rem; }
    @media(max-width:900px){ .approach-pillar-grid { grid-template-columns:1fr 1fr; } }
    @media(max-width:600px){ .approach-pillar-grid { grid-template-columns:1fr; } }
    .approach-pillar-card { background:var(--card); border:1px solid var(--border); border-radius:6px; padding:2rem; box-shadow:0 1px 3px rgba(27,49,120,0.04), 0 4px 12px rgba(27,49,120,0.04); transition:box-shadow 0.3s; }
    .approach-pillar-card:hover { box-shadow:0 4px 20px rgba(27,49,120,0.1); }

    /* Approach attributes bar */
    .attr-bar { width:1.25rem; height:2px; background:var(--gold); border-radius:1px; margin-bottom:0.4rem; }
    .attr-label { font-family:'Inter',sans-serif; font-size:0.68rem; letter-spacing:0.1em; text-transform:uppercase; color:var(--muted-fg); font-weight:500; }

    /* Grid helpers */
    .grid-2 { display:grid; grid-template-columns:1fr 1fr; gap:3rem; }
    .grid-3 { display:grid; grid-template-columns:1fr 1fr 1fr; gap:1.5rem; }
    @media(max-width:900px){ .grid-2 { grid-template-columns:1fr; } .grid-3 { grid-template-columns:1fr 1fr; } }
    @media(max-width:600px){ .grid-3 { grid-template-columns:1fr; } }

    .h2-section { font-family:'Playfair Display',serif; font-weight:400; font-size:clamp(2rem,4vw,3.25rem); line-height:1.1; letter-spacing:-0.015em; }
    .italic-gold { font-style:italic; color:var(--gold); }
    .italic-navy { font-style:italic; color:var(--primary); }
    .body-md { font-family:'Inter',sans-serif; font-size:0.875rem; line-height:1.8; color:var(--muted-fg); }

    /* Approach intro grid */
    .approach-intro-attrs { display:flex; gap:2rem; margin-top:2rem; padding-top:2rem; border-top:1px solid var(--border); flex-wrap:wrap; }
  </style>
</head>
<body>

<!-- ══════════════════════════════════════════
     NAVIGATION
══════════════════════════════════════════ -->
<nav class="site-nav">
  <div class="inner container">
    <button class="nav-logo" onclick="showPage('home')">
      ${LOGO ? `<img src="${LOGO}" alt="PGI Logo" />` : '<div style="width:48px;height:48px;background:hsl(226,72%,18%);border-radius:4px;"></div>'}
      <span>
        <span class="brand">Pangea Global</span>
        <span class="sub">Investments</span>
      </span>
    </button>
    <div class="nav-links">
      <button class="nav-link" onclick="showPage('what-we-do')">What We Do</button>
      <button class="nav-link" onclick="showPage('investment-thesis')">Thesis</button>
      <button class="nav-link" onclick="showPage('our-approach')">Approach</button>
      <button class="nav-link" onclick="showPage('home'); setTimeout(()=>scrollToId('strategy'),100)">Strategy</button>
      <button class="nav-link" onclick="showPage('home'); setTimeout(()=>scrollToId('contact'),100)">Contact</button>
    </div>
    <button class="nav-cta" onclick="showPage('home'); setTimeout(()=>scrollToId('contact'),100)">Inquire</button>
  </div>
</nav>

<!-- ══════════════════════════════════════════
     PAGE: HOME
══════════════════════════════════════════ -->
<div id="page-home" class="page active">

  <!-- HERO -->
  <section class="hero-home" id="hero-section">
    <!-- City photo backgrounds -->
    <div id="slide-bg-toronto" class="hero-slide-bg" style="background-image:url('${TORONTO}'); opacity:1;"></div>
    <div id="slide-bg-nairobi" class="hero-slide-bg" style="background-image:url('${NAIROBI}'); opacity:0;"></div>
    <div id="slide-bg-lagos"   class="hero-slide-bg" style="background-image:url('${LAGOS}');   opacity:0;"></div>

    <!-- Overlay (switches between city/abstract) -->
    <div id="hero-city-overlay" class="hero-overlay"></div>
    <div id="hero-abstract-overlay" class="hero-overlay-abstract" style="display:none;"></div>

    <!-- Africa SVG (abstract slides only) -->
    <svg id="africa-svg" class="hero-africa-svg" viewBox="0 0 340 520" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:none;">
      <path d="M120 20 C100 18, 80 22, 65 30 C50 38, 40 52, 35 68 C28 88, 25 110, 20 130 C15 152, 10 172, 12 192 C14 212, 22 228, 18 248 C14 268, 8 285, 14 305 C20 324, 34 338, 44 356 C56 376, 64 396, 78 414 C92 432, 108 446, 126 458 C144 470, 162 478, 180 484 C198 490, 216 490, 232 484 C248 478, 260 466, 270 452 C280 438, 286 422, 294 408 C304 390, 316 374, 318 356 C320 338, 312 322, 308 304 C304 286, 304 268, 300 250 C296 232, 286 216, 286 198 C286 180, 294 163, 292 145 C290 127, 278 112, 272 95 C266 78, 265 60, 254 46 C243 32, 225 26, 208 22 C191 18, 170 16, 150 16 C140 16, 130 18, 120 20 Z" stroke="hsl(45,30%,95%)" stroke-width="1.4" fill="hsl(45,30%,95%)" fill-opacity="0.06"/>
    </svg>

    <!-- Slide content -->
    <div class="hero-slide-content">
      <div id="slide-content"></div>

      <!-- Carousel controls -->
      <div class="carousel-controls">
        <div class="carousel-arrows">
          <button class="carousel-arrow" onclick="heroPrev()" aria-label="Previous slide">
            <svg viewBox="0 0 24 24"><polyline points="15,18 9,12 15,6"/></svg>
          </button>
          <button class="carousel-arrow" onclick="heroNext()" aria-label="Next slide">
            <svg viewBox="0 0 24 24"><polyline points="9,6 15,12 9,18"/></svg>
          </button>
        </div>
        <div class="carousel-tabs" id="carousel-tabs"></div>
        <div class="carousel-counter">
          <span class="current" id="slide-current">01</span>
          <span style="margin:0 4px; color:hsl(45,15%,45%);">/</span>
          <span style="color:hsl(45,15%,45%);">05</span>
        </div>
      </div>
    </div>

    <!-- Stats bar -->
    <div class="stats-bar">
      <div class="stats-bar-inner">
        <div class="stat-bar-item">
          <div class="stat-bar-value">$330B+</div>
          <div class="stat-bar-label">Unmet Credit Demand Across Africa</div>
        </div>
        <div class="stat-bar-item">
          <div class="stat-bar-value">3%</div>
          <div class="stat-bar-label">Formal Credit Penetration in Nigeria</div>
        </div>
        <div class="stat-bar-item">
          <div class="stat-bar-value">1,000+</div>
          <div class="stat-bar-label">African Fintechs in Operation — and Growing</div>
        </div>
        <div class="stat-bar-item">
          <div class="stat-bar-value">0.3%</div>
          <div class="stat-bar-label">Of Global Private Credit Deployed in Africa</div>
        </div>
      </div>
    </div>
  </section>

  <!-- THE PROBLEM -->
  <section id="thesis" style="background:var(--bg); padding:6rem 0; position:relative;">
    <div style="position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);"></div>
    <div class="container">
      <div class="grid-2" style="align-items:start;">
        <div>
          <div style="margin-bottom:1.25rem;"><span class="label-overline">01 — The Problem</span></div>
          <div class="rule-navy"></div>
          <h2 class="h2-section" style="color:var(--fg); margin-bottom:2rem;">
            The Credit Gap Is Structural.
            <span class="italic-navy"> Not Cyclical.</span>
          </h2>
          <div style="display:flex;flex-direction:column;gap:1.25rem;margin-bottom:2.5rem;">
            <p class="body-md">Africa has made remarkable progress in financial account ownership. Mobile money has connected hundreds of millions of people to the financial system for the first time. But account ownership is not the same as financial access. The real crisis — and the real opportunity — is the credit gap.</p>
            <p class="body-md">African banks are constrained by short-term deposit bases, rigid collateral requirements, and capital adequacy rules designed for a different kind of economy. Fintechs can reach the underserved, but they need debt capital to lend at scale. Private credit is the missing infrastructure.</p>
          </div>
          <div style="border-left:3px solid var(--primary);padding-left:1.5rem;">
            <blockquote class="pull-quote" style="font-size:clamp(1rem,1.7vw,1.2rem);line-height:1.6;color:var(--fg);">"Financial inclusion is not the nicest thing to do with private capital in Africa. It is the most commercially rational thing to do."</blockquote>
            <cite style="display:block;margin-top:0.75rem;font-family:'Inter',sans-serif;font-size:0.62rem;letter-spacing:0.14em;color:var(--muted-fg);font-style:normal;text-transform:uppercase;">— The Pangea Investment Thesis, 2026</cite>
          </div>
        </div>
        <div style="padding-top:4rem;display:flex;flex-direction:column;gap:1rem;">
          <div class="stat-card">
            <div class="num">$331B</div>
            <div class="lbl">Estimated credit gap</div>
            <div class="sub">across Sub-Saharan Africa</div>
          </div>
          <div class="stat-card">
            <div class="num">54</div>
            <div class="lbl">African nations, one thesis</div>
            <div class="sub">unified under financial inclusion</div>
          </div>
          <div class="stat-card">
            <div class="num">2x</div>
            <div class="lbl">GDP growth vs. global avg.</div>
            <div class="sub">driven by demographic expansion</div>
          </div>
        </div>
      </div>
    </div>
    <div style="position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);"></div>
  </section>

  <!-- OUR APPROACH (home section) -->
  <section id="approach" style="background:var(--bg); padding:6rem 0; position:relative;">
    <div style="position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);"></div>
    <div class="container">
      <div style="max-width:42rem;margin-bottom:5rem;">
        <div style="margin-bottom:1.25rem;"><span class="label-overline">02 — Our Approach</span></div>
        <div class="rule-navy"></div>
        <h2 class="h2-section" style="color:var(--fg);margin-bottom:1.5rem;">How Pangea Creates Value</h2>
        <p class="body-md" style="max-width:36rem;">We do not invest in fintechs. We are the debt infrastructure behind them — the warehouse line that allows a Nigerian digital lender to grow from 5,000 to 50,000 borrowers.</p>
      </div>
      <div class="approach-pillars">
        <div class="approach-pillar-grid">
          <div class="approach-pillar-card">
            <div style="margin-bottom:1.25rem;font-family:'Inter',sans-serif;font-size:0.65rem;letter-spacing:0.2em;color:var(--primary);">01</div>
            <div class="rule-navy" style="width:2rem;margin-bottom:1.25rem;"></div>
            <h3 style="font-family:'Playfair Display',serif;font-size:1.375rem;margin-bottom:1rem;color:var(--fg);">Contractual Returns</h3>
            <p class="body-md">Our return is contractual, not equity-dependent. We are senior lenders to proven fintech operators — the coupon is fixed, the covenant is legal.</p>
          </div>
          <div class="approach-pillar-card">
            <div style="margin-bottom:1.25rem;font-family:'Inter',sans-serif;font-size:0.65rem;letter-spacing:0.2em;color:var(--primary);">02</div>
            <div class="rule-navy" style="width:2rem;margin-bottom:1.25rem;"></div>
            <h3 style="font-family:'Playfair Display',serif;font-size:1.375rem;margin-bottom:1rem;color:var(--fg);">Measurable Impact</h3>
            <p class="body-md">Every loan we fund has a traceable end borrower. Impact is not a narrative — it is a data point. We report on it with the same rigour as financial returns.</p>
          </div>
          <div class="approach-pillar-card">
            <div style="margin-bottom:1.25rem;font-family:'Inter',sans-serif;font-size:0.65rem;letter-spacing:0.2em;color:var(--primary);">03</div>
            <div class="rule-navy" style="width:2rem;margin-bottom:1.25rem;"></div>
            <h3 style="font-family:'Playfair Display',serif;font-size:1.375rem;margin-bottom:1rem;color:var(--fg);">Institutional Discipline</h3>
            <p class="body-md">We operate with the rigour of a tier-1 credit desk. Covenant packages, reporting standards, and legal frameworks built for institutional LPs.</p>
          </div>
        </div>
      </div>
      <div style="border-top:1px solid var(--border);padding-top:3.5rem;" class="grid-2">
        <div>
          <div class="rule-navy"></div>
          <h3 style="font-family:'Playfair Display',serif;font-size:clamp(1.5rem,2.6vw,2.25rem);color:var(--fg);line-height:1.2;">
            Financial Inclusion Is the <span class="italic-navy">Master Vertical</span>
          </h3>
        </div>
        <div>
          <p class="body-md" style="margin-bottom:1.5rem;">Every major impact and return theme in African private credit flows through the financial inclusion thesis. We do not need to be a generalist to be diversified. We need to be a specialist in the right place.</p>
          <div style="display:flex;gap:2rem;padding-top:1.25rem;border-top:1px solid var(--border);flex-wrap:wrap;">
            <div><div style="width:1.25rem;height:2px;background:var(--primary);border-radius:1px;margin-bottom:0.35rem;"></div><div style="font-family:'Inter',sans-serif;font-size:0.72rem;font-weight:600;letter-spacing:0.04em;color:var(--primary);text-transform:uppercase;">Senior Secured</div><div style="font-family:'Inter',sans-serif;font-size:0.72rem;color:var(--muted-fg);margin-top:0.2rem;">Position in capital stack</div></div>
            <div><div style="width:1.25rem;height:2px;background:var(--primary);border-radius:1px;margin-bottom:0.35rem;"></div><div style="font-family:'Inter',sans-serif;font-size:0.72rem;font-weight:600;letter-spacing:0.04em;color:var(--primary);text-transform:uppercase;">USD-denominated</div><div style="font-family:'Inter',sans-serif;font-size:0.72rem;color:var(--muted-fg);margin-top:0.2rem;">Currency of facility agreements</div></div>
          </div>
        </div>
      </div>
    </div>
    <div style="position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);"></div>
  </section>

  <!-- INVESTMENT STRATEGY -->
  <section id="strategy" style="background:var(--hero-bg); padding:6rem 0; position:relative; overflow:hidden;">
    <div style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 80% 10%,rgba(60,90,180,0.3) 0%,transparent 55%),radial-gradient(ellipse at 10% 90%,rgba(10,18,48,0.5) 0%,transparent 50%);"></div>
    <div class="container" style="position:relative;z-index:10;">
      <div style="max-width:42rem;margin-bottom:5rem;">
        <div style="margin-bottom:1.25rem;"><span class="label-gold">03 — Investment Strategy</span></div>
        <div class="rule-gold"></div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(2rem,4vw,3.25rem);line-height:1.1;color:hsl(45,30%,94%);margin-bottom:1rem;">Four Sectors. One Coherent Thesis.</h2>
        <p style="font-family:'Inter',sans-serif;font-size:0.875rem;line-height:1.7;color:hsl(226,20%,70%);">Financial inclusion is the trunk from which every other investment theme branches.</p>
      </div>
      <div class="sector-grid">
        <div class="sector-card">
          <div class="sector-num">01</div>
          <h3 class="sector-title">Consumer Lending</h3>
          <p class="sector-body">Digital lenders extending credit to underserved households and micro-entrepreneurs. The front line of financial inclusion.</p>
        </div>
        <div class="sector-card">
          <div class="sector-num">02</div>
          <h3 class="sector-title">SME Finance</h3>
          <p class="sector-body">Working capital and growth financing for Africa's small businesses — the engine of job creation and economic mobility.</p>
        </div>
        <div class="sector-card">
          <div class="sector-num">03</div>
          <h3 class="sector-title">AgriFinance</h3>
          <p class="sector-body">Credit solutions for smallholder farmers and agricultural value chains, unlocking productivity and food security.</p>
        </div>
        <div class="sector-card">
          <div class="sector-num">04</div>
          <h3 class="sector-title">Climate &amp; Energy</h3>
          <p class="sector-body">Financing the transition to distributed energy access — solar, clean cooking, sustainable infrastructure.</p>
        </div>
      </div>
      <div style="max-width:48rem;margin:0 auto;">
        <div class="quote-box-gold">
          <span class="corner tl"></span><span class="corner tr"></span>
          <span class="corner bl"></span><span class="corner br"></span>
          <p class="pull-quote" style="font-size:clamp(1rem,1.8vw,1.3rem);line-height:1.75;color:hsl(45,25%,86%);">"The gap is structural. The capital is scarce. The returns are contractual. The impact is measurable. The tailwinds are accelerating."</p>
        </div>
      </div>
    </div>
  </section>

  <!-- IMPACT & RETURN -->
  <section style="background:var(--bg); padding:6rem 0; position:relative;">
    <div style="position:absolute;top:0;left:0;right:0;height:1px;background:var(--border);"></div>
    <div class="container" style="position:relative;z-index:10;">
      <div style="max-width:64rem;margin-bottom:5rem;">
        <div style="margin-bottom:1.25rem;"><span class="label-overline">04 — The Thesis</span></div>
        <div class="rule-navy"></div>
        <h2 style="font-family:'Playfair Display',serif;font-weight:400;font-style:italic;font-size:clamp(2.2rem,5vw,4.25rem);line-height:1.08;color:var(--fg);">
          Impact and Return <span style="font-style:normal;color:var(--primary);">Are the Same Trade</span>
        </h2>
      </div>
      <div class="grid-2" style="margin-bottom:5rem;gap:5rem;align-items:start;">
        <div>
          <p style="font-family:'Inter',sans-serif;font-size:0.9rem;line-height:1.85;color:var(--muted-fg);">The structural credit gap that creates impact — the absence of formal credit for underserved Africans — is precisely the gap that generates premium risk-adjusted returns for lenders who can navigate it. The complexity premium, the scarcity premium, and the DFI impact arbitrage all flow from the same underlying market dynamic.</p>
        </div>
        <div style="border-left:3px solid var(--primary);padding-left:1.5rem;display:flex;align-items:center;">
          <p class="pull-quote" style="font-size:clamp(1rem,1.8vw,1.25rem);line-height:1.7;color:var(--fg);">"We do not trade return for impact. The thesis generates both."</p>
        </div>
      </div>
      <div style="border-top:1px solid var(--border);">
        <div class="premium-row">
          <div style="display:flex;align-items:start;gap:1rem;">
            <div style="width:3px;height:1.5rem;background:var(--primary);border-radius:2px;flex-shrink:0;margin-top:0.3rem;"></div>
            <h3 style="font-family:'Playfair Display',serif;font-size:clamp(1.1rem,1.8vw,1.45rem);color:var(--fg);">Complexity Premium</h3>
          </div>
          <div style="display:flex;align-items:center;"><p class="body-md">Operating in markets where few institutional lenders have the expertise or infrastructure commands a structural yield advantage.</p></div>
        </div>
        <div class="premium-row">
          <div style="display:flex;align-items:start;gap:1rem;">
            <div style="width:3px;height:1.5rem;background:var(--primary);border-radius:2px;flex-shrink:0;margin-top:0.3rem;"></div>
            <h3 style="font-family:'Playfair Display',serif;font-size:clamp(1.1rem,1.8vw,1.45rem);color:var(--fg);">Scarcity Premium</h3>
          </div>
          <div style="display:flex;align-items:center;"><p class="body-md">Debt capital is scarce relative to the opportunity. Scarcity means terms, pricing, and covenant control favor the lender.</p></div>
        </div>
        <div class="premium-row">
          <div style="display:flex;align-items:start;gap:1rem;">
            <div style="width:3px;height:1.5rem;background:var(--primary);border-radius:2px;flex-shrink:0;margin-top:0.3rem;"></div>
            <h3 style="font-family:'Playfair Display',serif;font-size:clamp(1.1rem,1.8vw,1.45rem);color:var(--fg);">DFI Impact Arbitrage</h3>
          </div>
          <div style="display:flex;align-items:center;"><p class="body-md">Development finance institutions co-invest at concessional rates alongside commercial capital, directly enhancing risk-adjusted returns.</p></div>
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact" style="background:var(--surface); padding:6rem 0; position:relative;">
    <div style="position:absolute;top:0;left:0;right:0;height:1px;background:var(--border);"></div>
    <div class="container">
      <div class="grid-2" style="gap:6rem;align-items:start;">
        <div>
          <div style="margin-bottom:1.25rem;"><span class="label-overline">05 — Contact</span></div>
          <div class="rule-navy"></div>
          <h2 style="font-family:'Playfair Display',serif;font-size:clamp(2rem,4vw,3rem);line-height:1.1;color:var(--fg);margin-bottom:1.5rem;">Begin a Conversation</h2>
          <p style="font-family:'Inter',sans-serif;font-size:0.9rem;line-height:1.85;color:var(--muted-fg);margin-bottom:2.5rem;max-width:28rem;">Pangea Global Investments Inc. is open to institutional investors, family offices, and accredited investors. We welcome inquiries from prospective LPs, DFI partners, and aligned co-investors.</p>
          <div>
            <div style="display:flex;align-items:baseline;gap:0.75rem;padding:0.6rem 0;border-bottom:1px solid var(--border);">
              <span style="font-family:'Inter',sans-serif;font-size:0.7rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:var(--muted-fg);min-width:9rem;flex-shrink:0;">Investor Relations</span>
              <a href="mailto:partners@investpangea.com" style="font-family:'Inter',sans-serif;font-size:0.875rem;color:var(--fg);transition:color 0.2s;" onmouseover="this.style.color='var(--primary)'" onmouseout="this.style.color='var(--fg)'">partners@investpangea.com</a>
            </div>
            <div style="display:flex;align-items:baseline;gap:0.75rem;padding:0.6rem 0;border-bottom:1px solid var(--border);">
              <span style="font-family:'Inter',sans-serif;font-size:0.7rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:var(--muted-fg);min-width:9rem;flex-shrink:0;">General</span>
              <a href="mailto:info@pgi.fund" style="font-family:'Inter',sans-serif;font-size:0.875rem;color:var(--fg);transition:color 0.2s;" onmouseover="this.style.color='var(--primary)'" onmouseout="this.style.color='var(--fg)'">info@pgi.fund</a>
            </div>
          </div>
        </div>
        <div>
          <div class="form-card" id="contact-form-wrap">
            <h3 style="font-family:'Playfair Display',serif;font-size:1.35rem;color:var(--fg);margin-bottom:1.75rem;padding-bottom:1.25rem;border-bottom:1px solid var(--border);">Investor Inquiry</h3>
            <form onsubmit="submitContactForm(event)" style="display:flex;flex-direction:column;gap:1.5rem;">
              <div>
                <label class="contact-label">Full Name</label>
                <input class="contact-input" type="text" placeholder="Your full name" required />
              </div>
              <div>
                <label class="contact-label">Organization</label>
                <input class="contact-input" type="text" placeholder="Firm or institution" required />
              </div>
              <div>
                <label class="contact-label">Email Address</label>
                <input class="contact-input" type="email" placeholder="your@email.com" required />
              </div>
              <div>
                <label class="contact-label">Message</label>
                <textarea class="contact-input" rows="4" placeholder="Tell us about your interest or inquiry..." style="resize:none;padding-top:0.75rem;" required></textarea>
              </div>
              <button type="submit" class="btn-primary">Submit Inquiry</button>
            </form>
          </div>
          <div id="contact-success" style="display:none; background:var(--card);border:1px solid var(--border);border-top:3px solid var(--primary);border-radius:0.5rem;padding:3rem 2.5rem;min-height:380px;display:none;flex-direction:column;justify-content:center;">
            <div class="rule-navy"></div>
            <p class="pull-quote" style="font-size:2rem;line-height:1.2;color:var(--fg);margin-bottom:0.75rem;">Thank you.</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.875rem;color:var(--muted-fg);">We will be in touch shortly.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  ${footerHTML()}

</div><!-- end page-home -->


<!-- ══════════════════════════════════════════
     PAGE: WHAT WE DO
══════════════════════════════════════════ -->
<div id="page-what-we-do" class="page">
  <section class="hero-dark" style="padding-top:140px;">
    <div class="glow"></div>
    <div class="hero-content container">
      <button class="back-link" onclick="showPage('home')">&#8592; Back to Home</button>
      <div class="slide-overline">
        <div class="slide-overline-bar"></div>
        <span class="slide-overline-text">What We Do</span>
      </div>
      <h1 class="h1-hero">
        A Platform Built<br>
        Around <span class="italic-gold" style="color:hsl(45,55%,88%);">One Conviction</span>
      </h1>
      <div class="slide-rule"></div>
      <p class="slide-body">Financial inclusion is not a charitable aspiration. It is the most structurally significant economic opportunity in the world's fastest-growing continent — and private capital is the missing infrastructure that unlocks it.</p>
    </div>
  </section>

  <!-- Services -->
  <section style="background:var(--bg);padding:6rem 0;">
    <div class="container">
      <div style="margin-bottom:1rem;"><span style="font-family:'Inter',sans-serif;font-size:0.68rem;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:var(--primary);">Our Services</span></div>
      <div class="rule-navy"></div>
      <h2 class="h2-section" style="color:var(--fg);margin-bottom:3rem;">How We Work</h2>
      <div class="services-grid">
        <div class="service-card">
          <div class="service-num">01</div>
          <h3 class="service-title">Capital Deployment</h3>
          <p class="service-body">We channel institutional and impact capital into structured debt facilities — warehouse lines, revolving credit, and term loans — for the fintechs, microfinance institutions, and SME lenders that are expanding formal financial access across West Africa and beyond.</p>
        </div>
        <div class="service-card">
          <div class="service-num">02</div>
          <h3 class="service-title">Ecosystem Engagement</h3>
          <p class="service-body">We work alongside regulators, development finance institutions, and private sector partners to build the operating environment that enables financial inclusion at scale — from policy dialogue to market infrastructure development.</p>
        </div>
        <div class="service-card">
          <div class="service-num">03</div>
          <h3 class="service-title">Investor Access</h3>
          <p class="service-body">Through our investment management platform at PGI Fund, we provide institutional investors — commercial, impact, and concessional — with structured access to Africa's private credit opportunity with institutional-grade reporting, governance, and risk management.</p>
        </div>
        <div class="service-card">
          <div class="service-num">04</div>
          <h3 class="service-title">Knowledge &amp; Insight</h3>
          <p class="service-body">We publish research, data, and analysis on Africa's financial inclusion landscape — helping investors, policymakers, and practitioners make more informed decisions. Our cross-border lens, spanning Nigeria, West Africa, and North America, is central to how we think.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- The Problem -->
  <section style="background:var(--surface);padding:6rem 0;">
    <div class="container">
      <div style="margin-bottom:1rem;"><span style="font-family:'Inter',sans-serif;font-size:0.68rem;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:var(--primary);">The Problem</span></div>
      <div class="rule-navy"></div>
      <h2 class="h2-section" style="color:var(--fg);margin-bottom:1.5rem;max-width:44rem;">
        The Credit Gap Is <span class="italic-navy">Structural.</span> Not Cyclical.
      </h2>
      <div class="grid-2" style="margin-bottom:3.5rem;">
        <p class="body-md">Africa has made remarkable progress in financial account ownership. Mobile money has connected hundreds of millions of people to the financial system for the first time. But account ownership is not the same as financial access. The real crisis — and the real opportunity — is the credit gap.</p>
        <p class="body-md">African banks are constrained by short-term deposit bases, rigid collateral requirements, and capital adequacy rules designed for a different kind of economy. They will not solve this problem. Fintechs can reach the underserved, but they need debt capital to lend at scale. Private credit is the missing infrastructure.</p>
      </div>
      <div class="credit-grid">
        <div class="credit-col">
          <div class="credit-stat"><div class="val">26%</div><div class="lbl">Nigerian Adults Remain Formally Unbanked</div><div class="src">EFInA / CBN, 2023</div></div>
          <div class="credit-stat"><div class="val">3%</div><div class="lbl">Formal Credit Penetration in Nigeria vs 40% CBN Target</div><div class="src">CBN, 2023</div></div>
          <div class="credit-stat" style="border-bottom:none;"><div class="val">$9B</div><div class="lbl">Unmet Annual SME Credit Demand — Nigeria Alone</div><div class="src">IFC, 2022</div></div>
        </div>
        <div class="credit-col">
          <div class="credit-stat"><div class="val">600M</div><div class="lbl">Africans Without Reliable Electricity — Served via Fintech-Enabled PAYG</div><div class="src">IEA, 2024</div></div>
          <div class="credit-stat"><div class="val">55%</div><div class="lbl">Of the Global Unbanked Population Are Women</div><div class="src">World Bank Findex, 2025</div></div>
          <div class="credit-stat" style="border-bottom:none;"><div class="val">$100B</div><div class="lbl">Annual African Remittances — Cross-Border Fintech Opportunity</div><div class="src">World Bank, 2024</div></div>
        </div>
        <div class="credit-col barriers-col" style="border-right:none;">
          <div class="barrier-item"><div class="barrier-num">01</div><div><div class="barrier-title">No Credit History</div><p class="barrier-body">80%+ of African SMEs operate informally. No payslip, no tax filings, no audited accounts. Traditional credit scoring excludes them entirely.</p></div></div>
          <div class="barrier-item"><div class="barrier-num">02</div><div><div class="barrier-title">Collateral Deficits</div><p class="barrier-body">Unclear land titles, weak movable asset registries, and inconsistent property rights make conventional collateral-backed lending structurally impractical.</p></div></div>
          <div class="barrier-item"><div class="barrier-num">03</div><div><div class="barrier-title">Short-Term Bank Capital</div><p class="barrier-body">Nigerian banks are funded by 90-day deposits. SMEs need 12–48 month facilities. The structural mismatch makes business lending unattractive for banks.</p></div></div>
          <div class="barrier-item" style="border-bottom:none;"><div class="barrier-num">04</div><div><div class="barrier-title">DFI Speed &amp; Scale</div><p class="barrier-body">Development finance institutions have the mandate but not the speed or flexibility. Ticket sizes below $20M are frequently uneconomical for large DFIs to originate directly.</p></div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- Quote -->
  <section style="background:var(--bg);padding:6rem 0;">
    <div style="max-width:56rem;margin:0 auto;padding:0 3rem;">
      <div class="quote-box">
        <span class="corner tl"></span><span class="corner tr"></span>
        <span class="corner bl"></span><span class="corner br"></span>
        <p class="pull-quote" style="font-size:clamp(1.1rem,2vw,1.5rem);line-height:1.65;color:var(--fg);margin-bottom:1.25rem;">
          "Financial inclusion is not the nicest thing to do with private capital in Africa.<br>
          It is the <strong style="font-family:'Lora',serif;font-style:normal;font-weight:600;color:var(--primary);">most commercially rational</strong> thing to do."
        </p>
        <p style="font-family:'Inter',sans-serif;font-size:0.65rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:var(--muted-fg);">— The Pangea Investment Thesis, 2026</p>
      </div>
    </div>
  </section>

  ${footerHTML()}
</div><!-- end page-what-we-do -->


<!-- ══════════════════════════════════════════
     PAGE: OUR APPROACH
══════════════════════════════════════════ -->
<div id="page-our-approach" class="page">
  <section style="background:var(--hero-bg);padding-top:140px;padding-bottom:80px;position:relative;overflow:hidden;">
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 15% 60%,rgba(60,90,180,0.35) 0%,transparent 55%),radial-gradient(ellipse at 85% 20%,rgba(187,152,84,0.12) 0%,transparent 50%);pointer-events:none;"></div>
    <div class="container" style="position:relative;z-index:10;">
      <button class="back-link" onclick="showPage('home')">&#8592; Back</button>
      <div class="slide-overline"><div class="slide-overline-bar"></div><span class="slide-overline-text">Our Approach</span></div>
      <h1 style="font-family:'Playfair Display',serif;font-weight:400;font-size:clamp(2.6rem,5.5vw,5rem);letter-spacing:-0.01em;line-height:1.08;color:hsl(45,30%,96%);max-width:700px;">
        How Pangea <span style="font-style:italic;color:var(--gold);">Creates Value</span>
      </h1>
    </div>
  </section>

  <!-- Intro -->
  <section style="background:var(--bg);padding:4.5rem 0;border-bottom:1px solid var(--border);">
    <div class="container">
      <div class="grid-2" style="gap:5rem;align-items:start;">
        <p style="font-family:'Playfair Display',serif;font-size:clamp(1.2rem,2vw,1.6rem);font-weight:400;line-height:1.55;color:var(--fg);">We do not invest in fintechs. We are the debt infrastructure behind them.</p>
        <div>
          <p style="font-family:'Inter',sans-serif;font-size:0.95rem;font-weight:400;line-height:1.8;color:var(--muted-fg);">The warehouse line that allows a Nigerian digital lender to grow from 5,000 to 50,000 borrowers. Our return is contractual. Our impact is measurable. Our approach is institutional.</p>
          <div style="display:flex;gap:2rem;margin-top:2rem;padding-top:2rem;border-top:1px solid var(--border);flex-wrap:wrap;">
            <div><div class="attr-bar"></div><div class="attr-label">Contractual Return</div></div>
            <div><div class="attr-bar"></div><div class="attr-label">Measurable Impact</div></div>
            <div><div class="attr-bar"></div><div class="attr-label">Institutional Grade</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Six Pillars -->
  <section style="padding:5rem 0 6.25rem;">
    <div class="container">
      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:3.5rem;">
        <div style="width:2rem;height:1px;background:rgba(187,152,84,0.5);"></div>
        <span style="font-family:'Inter',sans-serif;font-size:0.62rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">Six Pillars</span>
      </div>
      <div class="pillar-grid">
        <div class="pillar-card">
          <div class="pillar-icon">
            <svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          </div>
          <h3 class="pillar-title">Structured Private Debt</h3>
          <p class="pillar-body">We deploy capital as senior secured debt — warehouse lines, revolvers, and term loans — not equity. This means we sit first in the repayment waterfall, earn contractually, and have enforceable covenants over borrower behaviour. Structure is our edge.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon">
            <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <h3 class="pillar-title">Impact by Architecture</h3>
          <p class="pillar-body">Impact is embedded in our credit agreements — not reported as a post-hoc narrative. Borrowing base definitions, covenant packages, and reporting requirements are all tied to inclusion metrics. Every loan disbursed by every borrower is traceable to a real outcome.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          </div>
          <h3 class="pillar-title">Cross-Border Intelligence</h3>
          <p class="pillar-body">Our institutional knowledge spans Nigeria's capital markets, West Africa's regulatory environment, and the Canadian and international investor landscape. This dual-axis perspective is how we source, structure, and distribute deals that others cannot access.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon">
            <svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </div>
          <h3 class="pillar-title">Blended Finance Architecture</h3>
          <p class="pillar-body">By aligning with DFI co-investors — IFC, FMO, Proparco, and development banks — we construct capital stacks where concessional first-loss tranches absorb risk and enhance risk-adjusted returns for commercial capital. Impact arbitrage is a return strategy, not a constraint.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon">
            <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3 class="pillar-title">Institutional-Grade Governance</h3>
          <p class="pillar-body">Our fund vehicles, reporting frameworks, and credit processes are designed to institutional standards — GIIN IRIS+ impact measurement, 2X Challenge gender lens criteria, LMA-compliant documentation, and quarterly financial reporting.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon">
            <svg viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
          </div>
          <h3 class="pillar-title">Recycling &amp; Compounding</h3>
          <p class="pillar-body">Short-tenor debt facilities — 12 to 36 months — allow capital to be recycled two to three times over a fund life. This compounding effect amplifies impact and returns simultaneously. A $5M warehouse line deployed twice generates $10M in credit access from a single allocation.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section style="background:var(--hero-bg);padding:5rem 0;border-top:1px solid rgba(200,180,130,0.1);">
    <div class="container" style="display:flex;flex-direction:column;gap:2rem;">
      <div style="display:flex;flex-wrap:wrap;align-items:start;justify-content:space-between;gap:2rem;">
        <div>
          <h2 style="font-family:'Playfair Display',serif;font-size:clamp(1.6rem,3vw,2.4rem);color:hsl(45,30%,96%);line-height:1.2;margin-bottom:0.75rem;">Ready to deploy <span style="font-style:italic;color:var(--gold);">alongside us?</span></h2>
          <p style="font-family:'Inter',sans-serif;font-size:0.9rem;color:hsl(45,12%,58%);line-height:1.7;max-width:480px;">We work with institutional investors, family offices, and development finance institutions seeking risk-adjusted exposure to Africa's private credit opportunity.</p>
        </div>
        <div class="flex-btns">
          <button class="btn-gold" onclick="showPage('home'); setTimeout(()=>scrollToId('contact'),100)">Investor Enquiry</button>
          <button class="btn-outline-light" onclick="showPage('what-we-do')">What We Do &#8594;</button>
        </div>
      </div>
    </div>
  </section>

  ${footerHTML()}
</div><!-- end page-our-approach -->


<!-- ══════════════════════════════════════════
     PAGE: INVESTMENT THESIS
══════════════════════════════════════════ -->
<div id="page-investment-thesis" class="page">
  <section style="background:var(--hero-bg);padding-top:140px;padding-bottom:90px;position:relative;overflow:hidden;">
    <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 10% 70%,rgba(60,90,180,0.38) 0%,transparent 55%),radial-gradient(ellipse at 90% 20%,rgba(187,152,84,0.1) 0%,transparent 50%);pointer-events:none;"></div>
    <div class="container" style="position:relative;z-index:10;">
      <button class="back-link" onclick="showPage('home')">&#8592; Back</button>
      <div class="slide-overline"><div class="slide-overline-bar"></div><span class="slide-overline-text">Investment Thesis</span></div>
      <h1 style="font-family:'Playfair Display',serif;font-weight:400;font-size:clamp(2.6rem,5.5vw,5rem);letter-spacing:-0.01em;line-height:1.08;color:hsl(45,30%,96%);max-width:800px;">
        Financial Inclusion Is the <span style="font-style:italic;color:var(--gold);">Master Vertical</span>
      </h1>
    </div>
  </section>

  <!-- Core thesis -->
  <section style="background:var(--bg);padding:4.5rem 0;border-bottom:1px solid var(--border);">
    <div class="container">
      <div style="display:grid;grid-template-columns:5fr 7fr;gap:3rem;align-items:start;">
        <p style="font-family:'Playfair Display',serif;font-size:clamp(1.2rem,2vw,1.65rem);font-weight:400;line-height:1.55;color:var(--fg);">Every major impact and return theme in African private credit flows through the financial inclusion thesis.</p>
        <div>
          <p style="font-family:'Inter',sans-serif;font-size:0.95rem;line-height:1.82;color:var(--muted-fg);max-width:560px;">We do not need to be a generalist to be diversified. We need to be a specialist in the right place. Africa's structural credit gap is not a temporary dislocation — it is the operating environment. Our thesis is built for it.</p>
          <div style="margin-top:2rem;padding-top:2rem;border-top:1px solid var(--border);display:flex;gap:2.5rem;flex-wrap:wrap;">
            <div><div style="width:1.25rem;height:2px;background:var(--gold);border-radius:1px;margin-bottom:0.4rem;"></div><div style="font-family:'Inter',sans-serif;font-size:0.68rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--muted-fg);font-weight:500;">Specialist Focus</div></div>
            <div><div style="width:1.25rem;height:2px;background:var(--gold);border-radius:1px;margin-bottom:0.4rem;"></div><div style="font-family:'Inter',sans-serif;font-size:0.68rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--muted-fg);font-weight:500;">Structural Opportunity</div></div>
            <div><div style="width:1.25rem;height:2px;background:var(--gold);border-radius:1px;margin-bottom:0.4rem;"></div><div style="font-family:'Inter',sans-serif;font-size:0.68rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--muted-fg);font-weight:500;">Diversified Exposure</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Investment Verticals -->
  <section style="padding:5rem 0 5.625rem;">
    <div class="container">
      <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:3.5rem;">
        <div style="width:2rem;height:1px;background:rgba(187,152,84,0.5);"></div>
        <span style="font-family:'Inter',sans-serif;font-size:0.62rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">Investment Verticals</span>
      </div>
      <div class="vertical-grid">
        <div class="vertical-card">
          <span class="vertical-num">01</span>
          <span class="vertical-tag" style="color:hsl(226,72%,60%);background:rgba(27,49,120,0.08);border:1px solid rgba(60,90,200,0.19);">CORE</span>
          <h3 class="vertical-title">Fintech &amp; Digital Lending Infrastructure</h3>
          <p class="vertical-body">Warehouse lines, working capital revolvers, and term loans to fintech lenders and digital credit platforms. Every $1M in debt capital enables 500–2,000 new loans to underserved borrowers. This is the engine of the thesis.</p>
        </div>
        <div class="vertical-card">
          <span class="vertical-num">02</span>
          <span class="vertical-tag" style="color:var(--gold);background:rgba(187,152,84,0.08);border:1px solid rgba(187,152,84,0.19);">CROSS-CUTTING</span>
          <h3 class="vertical-title">Gender Lens Investing</h3>
          <p class="vertical-body">Women represent 55% of the global unbanked. Closing the gender credit gap is financial inclusion — executed with a gender lens. Facilities to women-led institutions and 2X Challenge-qualifying borrowers unlock DFI concessional capital and represent a systematically underpriced segment.</p>
        </div>
        <div class="vertical-card">
          <span class="vertical-num">03</span>
          <span class="vertical-tag" style="color:hsl(158,40%,45%);background:rgba(50,160,120,0.08);border:1px solid rgba(50,160,120,0.19);">ADJACENT</span>
          <h3 class="vertical-title">Climate &amp; Energy Transition</h3>
          <p class="vertical-body">Pay-as-you-go solar, mini-grids, and e-mobility are delivered via mobile-money-enabled micropayments — a fintech model at its core. Clean energy access and financial inclusion are the same transaction. 600 million Africans without electricity represent both a climate imperative and a credit market.</p>
        </div>
        <div class="vertical-card">
          <span class="vertical-num">04</span>
          <span class="vertical-tag" style="color:hsl(158,40%,45%);background:rgba(50,160,120,0.08);border:1px solid rgba(50,160,120,0.19);">ADJACENT</span>
          <h3 class="vertical-title">Agricultural Finance</h3>
          <p class="vertical-body">80 million African farmers receive agricultural payments in cash. Digitising agricultural supply chains via agri-fintech is the next frontier of inclusion — and a large, underserved credit market. Supply chain finance facilities to agri-fintechs generate inclusion at scale through every digital payment made to a smallholder farmer.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- PGI Fund -->
  <section style="background:var(--hero-bg);border-top:1px solid rgba(200,180,130,0.1);border-bottom:1px solid rgba(200,180,130,0.1);">
    <div class="container" style="padding-top:5rem;padding-bottom:5rem;">
      <div class="grid-2" style="gap:4rem;align-items:center;">
        <div>
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:2rem;">
            <div style="width:2rem;height:1px;background:rgba(187,152,84,0.6);"></div>
            <span style="font-family:'Inter',sans-serif;font-size:0.62rem;letter-spacing:0.22em;text-transform:uppercase;color:var(--gold);">Investment Management</span>
          </div>
          <h2 style="font-family:'Playfair Display',serif;font-size:clamp(2rem,3.5vw,3.2rem);line-height:1.1;color:hsl(45,30%,96%);margin-bottom:1.5rem;">The Investment Vehicle: <span style="font-style:italic;color:var(--gold);">PGI Fund</span></h2>
          <p style="font-family:'Inter',sans-serif;font-size:0.9rem;line-height:1.82;color:hsl(45,15%,68%);margin-bottom:1.25rem;max-width:520px;">PGI Fund is Pangea's alternative investment management platform — a private credit vehicle designed to give institutional investors structured, governed access to Africa's financial inclusion opportunity. Built to the standards of international capital markets, anchored in Nigeria, and connected to Canadian and global investor networks.</p>
          <p style="font-family:'Inter',sans-serif;font-size:0.78rem;line-height:1.7;color:hsl(45,12%,45%);max-width:480px;font-style:italic;">PGI Fund operates as a separate investment management entity. For investment terms, fund structure, and investor enquiries, please visit pgi.fund directly.</p>
        </div>
        <div style="display:flex;justify-content:flex-end;">
          <div class="pgi-fund-card">
            <p style="font-family:'Playfair Display',serif;font-size:1.5rem;color:var(--gold);margin-bottom:1rem;letter-spacing:0.02em;">pgi.fund</p>
            <div style="display:flex;flex-direction:column;gap:0.35rem;margin-bottom:1.75rem;">
              <span style="font-family:'Inter',sans-serif;font-size:0.72rem;color:hsl(45,15%,60%);letter-spacing:0.04em;">Alternative Investments</span>
              <span style="font-family:'Inter',sans-serif;font-size:0.72rem;color:hsl(45,15%,60%);letter-spacing:0.04em;">Private Credit Platform</span>
              <span style="font-family:'Inter',sans-serif;font-size:0.72rem;color:hsl(45,15%,60%);letter-spacing:0.04em;">Africa Financial Inclusion</span>
            </div>
            <a href="https://pgi.fund" target="_blank" rel="noopener" class="btn-gold" style="display:inline-block;text-decoration:none;font-size:0.72rem;">Visit PGI Fund &#8594;</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- The Market -->
  <section style="background:var(--hero-bg);padding:5.625rem 0;border-top:1px solid rgba(200,180,130,0.1);">
    <div class="container">
      <div class="grid-2" style="gap:4rem;align-items:start;">
        <div>
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:2rem;">
            <div style="width:2rem;height:1px;background:rgba(187,152,84,0.5);"></div>
            <span style="font-family:'Inter',sans-serif;font-size:0.62rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold);">The Market</span>
          </div>
          <h2 style="font-family:'Playfair Display',serif;font-size:clamp(2rem,3.5vw,3.2rem);line-height:1.12;color:hsl(45,30%,96%);margin-bottom:2.5rem;">Nigeria First.<br><span style="font-style:italic;color:var(--gold);">West Africa Next.</span><br>Pan-African by Design.</h2>
          <div style="display:flex;flex-direction:column;gap:1.5rem;">
            <p style="font-family:'Inter',sans-serif;font-size:0.875rem;line-height:1.82;color:hsl(45,15%,65%);">Nigeria is the largest economy in Africa, home to one-third of the continent's entire fintech market, and the most data-rich financial inclusion environment on the continent. It is also one of the most dramatically undercredited economies relative to its size and GDP. This combination — enormous population, capital-hungry fintechs, and structural bank underserving — is precisely the environment where structured private credit generates both superior returns and measurable impact.</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.875rem;line-height:1.82;color:hsl(45,15%,65%);">Our West Africa anchor reflects a deliberate sequencing strategy. We build deep expertise, relationships, and track record in Nigeria before expanding into neighbouring markets. The regulatory frameworks, fintech ecosystems, and institutional networks are increasingly aligned across ECOWAS — our Nigeria foundation is the natural launchpad.</p>
            <p style="font-family:'Inter',sans-serif;font-size:0.875rem;line-height:1.82;color:hsl(45,15%,65%);">And the opportunity is not closing. The $330B structural credit gap across Africa grows with every new fintech that scales, every new smartphone that connects, every new mobile money account that is opened. This is a decade-long investment thesis, not a fleeting window.</p>
          </div>
        </div>
        <div>
          <div class="market-stat"><div class="mv">$9B</div><div class="ml">Unmet SME credit demand — Nigeria alone</div><div class="ms">IFC, 2022</div></div>
          <div class="market-stat"><div class="mv">1,000+</div><div class="ml">Fintech companies operating in Africa — nearly tripled since 2020</div><div class="ms">European Investment Bank, 2024</div></div>
          <div class="market-stat"><div class="mv">$65B</div><div class="ml">Projected Africa fintech revenue by 2030 — 13x growth from today</div><div class="ms">McKinsey &amp; Company</div></div>
          <div class="market-stat"><div class="mv">475M</div><div class="ml">African mobile internet users by 2025 — expanding addressable market for our borrowers</div><div class="ms">GSMA, 2024</div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section style="background:var(--bg);padding:5rem 0;border-top:1px solid var(--border);">
    <div class="container" style="display:flex;flex-wrap:wrap;align-items:start;justify-content:space-between;gap:2rem;">
      <div>
        <h2 style="font-family:'Playfair Display',serif;font-size:clamp(1.6rem,3vw,2.4rem);color:var(--fg);line-height:1.2;margin-bottom:0.75rem;">Understand how we <span style="font-style:italic;color:var(--gold);">structure the opportunity</span></h2>
        <p style="font-family:'Inter',sans-serif;font-size:0.9rem;color:var(--muted-fg);line-height:1.7;max-width:480px;">Our approach translates this thesis into institutional-grade credit instruments.</p>
      </div>
      <div class="flex-btns">
        <button class="btn-gold" onclick="showPage('our-approach')">Our Approach</button>
        <button class="btn-outline-dark" onclick="showPage('home'); setTimeout(()=>scrollToId('contact'),100)">Investor Enquiry &#8594;</button>
      </div>
    </div>
  </section>

  ${footerHTML()}
</div><!-- end page-investment-thesis -->


<script>
// ── Page routing ──────────────────────────────────────────
const PAGES = ['home','what-we-do','our-approach','investment-thesis'];
function showPage(id) {
  PAGES.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.classList.toggle('active', p === id);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ── Hero carousel ─────────────────────────────────────────
const SLIDES = [
  {
    type: 'city',
    bg: 'toronto',
    overline: 'Toronto, Canada',
    lines: ['Where Capital', 'Meets', 'African Ambition'],
    italicLine: 1,
    italicColor: 'var(--gold)',
    body: 'From Toronto, we source and structure capital from North America\\'s deepest institutional markets, channelling it into Africa\\'s most promising credit opportunities.',
    label: 'Toronto'
  },
  {
    type: 'abstract',
    overline: 'Africa Financial Inclusion Platform',
    lines: ['Capital That', 'Opens Doors', 'Across Africa'],
    italicLine: 1,
    italicColor: 'var(--gold)',
    body: 'Pangea is an Africa-focused financial inclusion platform deploying structured private capital into the institutions, fintechs, and entrepreneurs that are building the formal financial system from the ground up.',
    label: 'Platform'
  },
  {
    type: 'city',
    bg: 'nairobi',
    overline: 'Nairobi, Kenya',
    lines: ['East Africa\\'s', 'Financial', 'Frontier'],
    italicLine: 2,
    italicColor: 'var(--gold)',
    body: 'Nairobi is the gateway to East Africa\\'s rapidly growing digital finance ecosystem — home to world-leading fintechs, a mobile-first population, and an emerging private credit market.',
    label: 'Nairobi'
  },
  {
    type: 'abstract',
    overline: 'Toronto · Nairobi · Lagos',
    lines: ['A Platform Built', 'Around One Conviction'],
    italicLine: 1,
    italicColor: 'hsl(45,55%,88%)',
    body: 'Private credit as infrastructure for Africa\\'s financial inclusion.',
    label: 'Conviction',
    special: 'conviction'
  },
  {
    type: 'city',
    bg: 'lagos',
    overline: 'Lagos, Nigeria',
    lines: ['Africa\\'s Largest', 'Credit', 'Opportunity'],
    italicLine: 1,
    italicColor: 'var(--gold)',
    body: 'Lagos anchors West Africa\\'s financial future. With over 200 million people, 3% formal credit penetration, and a booming fintech sector, Nigeria represents the continent\\'s most compelling investment thesis.',
    label: 'Lagos'
  }
];

let currentSlide = 0;
let slideTimer = null;

function renderSlide(idx) {
  const s = SLIDES[idx];
  const isCity = s.type === 'city';
  const isAbstract = s.type === 'abstract';

  // City photo backgrounds
  ['toronto','nairobi','lagos'].forEach(city => {
    const el = document.getElementById('slide-bg-' + city);
    if (el) el.style.opacity = (isCity && s.bg === city) ? '1' : '0';
  });

  // Overlays
  document.getElementById('hero-city-overlay').style.display = isCity ? 'block' : 'none';
  document.getElementById('hero-abstract-overlay').style.display = isAbstract ? 'block' : 'none';
  document.getElementById('africa-svg').style.display = isAbstract ? 'block' : 'none';

  // Content
  let btns = '';
  if (s.special === 'conviction') {
    btns = \`<div class="flex-btns">
      <button class="btn-gold" style="background:hsl(45,30%,96%);color:hsl(210,20%,12%);font-weight:500;" onclick="scrollToId('thesis')">Explore the Thesis</button>
      <button class="btn-outline-light" onclick="scrollToId('contact')">Request Information <span>&#8594;</span></button>
    </div>\`;
  } else {
    btns = \`<div class="flex-btns">
      <button class="btn-gold" onclick="scrollToId('thesis')">Our Platform</button>
      <button class="btn-outline-light" onclick="scrollToId('contact')">PGI Fund &#8594;</button>
    </div>\`;
  }

  const headingHTML = s.lines.map((line, i) => {
    const style = i === s.italicLine ? \`font-style:italic;color:\${s.italicColor};\` : '';
    return \`<span style="display:block;\${style}">\${line}</span>\`;
  }).join('');

  document.getElementById('slide-content').innerHTML = \`
    <div class="slide-overline">
      <div class="slide-overline-bar"></div>
      <span class="slide-overline-text">\${s.overline}</span>
    </div>
    <div class="h1-hero">\${headingHTML}</div>
    <div class="slide-rule"></div>
    <p class="slide-body">\${s.body}</p>
    \${btns}
  \`;

  // Tabs
  const tabsEl = document.getElementById('carousel-tabs');
  tabsEl.innerHTML = SLIDES.map((sl, i) => \`
    <button class="carousel-tab" onclick="goToSlide(\${i})" aria-label="Slide \${sl.label}">
      <div class="carousel-tab-bar \${i === idx ? 'active' : 'inactive'}"></div>
      <span class="carousel-tab-label \${i === idx ? 'active' : 'inactive'}">\${sl.label}</span>
    </button>
  \`).join('');

  // Counter
  document.getElementById('slide-current').textContent = String(idx + 1).padStart(2, '0');
}

function goToSlide(idx) {
  currentSlide = idx;
  renderSlide(idx);
  resetTimer();
}
function heroNext() { goToSlide((currentSlide + 1) % SLIDES.length); }
function heroPrev() { goToSlide((currentSlide - 1 + SLIDES.length) % SLIDES.length); }
function resetTimer() {
  if (slideTimer) clearInterval(slideTimer);
  slideTimer = setInterval(heroNext, 6000);
}

// Init
renderSlide(0);
resetTimer();

// ── Contact form ──────────────────────────────────────────
function submitContactForm(e) {
  e.preventDefault();
  document.getElementById('contact-form-wrap').style.display = 'none';
  const s = document.getElementById('contact-success');
  s.style.display = 'flex';
}
</script>
</body>
</html>`;

function footerHTML(): string {
  return `<footer class="site-footer">
  <div class="container" style="padding-top:4rem;padding-bottom:2.5rem;">
    <div class="footer-grid" style="margin-bottom:3.5rem;">
      <div>
        <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:1rem;">
          <span class="footer-brand">Invest<span style="color:var(--gold);">Pangea</span></span>
        </div>
        <p style="font-family:'Inter',sans-serif;font-size:0.8rem;line-height:1.75;color:hsl(45,12%,58%);max-width:220px;">An Africa-focused financial inclusion platform deploying structured private capital into the institutions building formal financial access across the continent.</p>
      </div>
      <div>
        <p class="footer-head">Platform</p>
        <button class="footer-link" onclick="showPage('what-we-do')">What We Do</button>
        <button class="footer-link" onclick="showPage('our-approach')">Our Approach</button>
        <button class="footer-link" onclick="showPage('investment-thesis')">Investment Themes</button>
        <button class="footer-link" onclick="showPage('investment-thesis')">The Market</button>
      </div>
      <div>
        <p class="footer-head">Investment Management</p>
        <button class="footer-link" onclick="showPage('home'); setTimeout(()=>scrollToId('contact'),100)">PGI Fund</button>
        <button class="footer-link" onclick="showPage('home'); setTimeout(()=>scrollToId('strategy'),100)">Investment Strategy</button>
        <button class="footer-link" onclick="showPage('home'); setTimeout(()=>scrollToId('contact'),100)">For Investors</button>
        <button class="footer-link" onclick="showPage('home'); setTimeout(()=>scrollToId('contact'),100)">Investor Enquiries</button>
      </div>
      <div>
        <p class="footer-head">Connect</p>
        <button class="footer-link" onclick="showPage('home'); setTimeout(()=>scrollToId('contact'),100)">Contact</button>
        <a class="footer-link" href="mailto:hello@investpangea.com">hello@investpangea.com</a>
        <a class="footer-link" href="https://linkedin.com" target="_blank" rel="noopener">LinkedIn</a>
      </div>
    </div>
    <div style="height:1px;background:rgba(200,180,130,0.12);margin-bottom:1.5rem;"></div>
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:2rem;">
      <p style="font-family:'Inter',sans-serif;font-size:0.72rem;color:hsl(45,12%,48%);letter-spacing:0.02em;">&#169; 2026 Pangea Global Investments. All rights reserved.</p>
      <p style="font-family:'Inter',sans-serif;font-size:0.72rem;color:hsl(45,12%,48%);letter-spacing:0.06em;">Toronto &middot; Nairobi &middot; Lagos</p>
    </div>
    <p style="font-family:'Inter',sans-serif;font-size:0.68rem;line-height:1.8;color:hsl(45,10%,40%);max-width:900px;margin-bottom:1rem;">This website is for informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities or investment products. Investment in private credit involves significant risks, including the risk of loss of principal. Past performance is not indicative of future results. Nothing on this website should be construed as investment, legal, tax, or regulatory advice. Prospective investors should conduct their own due diligence and consult independent professional advisors.</p>
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
      <a href="#" style="display:inline-block;font-family:'Inter',sans-serif;font-size:0.68rem;color:var(--gold);border:1px solid hsl(43,40%,35%);padding:0.28rem 0.7rem;border-radius:4px;text-decoration:none;">&#8595; Download ZIP</a>
      <a href="#" style="display:inline-block;font-family:'Inter',sans-serif;font-size:0.68rem;color:hsl(45,15%,50%);border:1px solid hsl(45,15%,30%);padding:0.28rem 0.7rem;border-radius:4px;text-decoration:none;">Download HTML</a>
    </div>
  </div>
</footer>`;
}

const OUT_HTML = join(BACKEND_PUBLIC, "pangea-global-website.html");
const OUT_EXPORT = join(BACKEND_PUBLIC, "pangea-export.html");

console.log("\nWriting HTML files...");
writeFileSync(OUT_HTML, html, "utf-8");
writeFileSync(OUT_EXPORT, html, "utf-8");
console.log(`  pangea-global-website.html  (${(Buffer.byteLength(html, "utf-8") / 1024 / 1024).toFixed(2)} MB)`);
console.log(`  pangea-export.html          (${(Buffer.byteLength(html, "utf-8") / 1024 / 1024).toFixed(2)} MB)`);
console.log("Done!");
