import { readFileSync, writeFileSync } from "fs";
import { join } from "path";
import JSZip from "jszip";

const PUBLIC = join(process.cwd(), "..", "webapp", "public");
const OUT = join(process.cwd(), "public", "pangea-global-website.zip");

// ─── Shared head snippet ──────────────────────────────────────────────────────
const sharedHead = `<meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <link rel="icon" href="images/favicon.ico"/>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&family=Lora:ital,wght@0,400;0,500;1,400;1,500&display=swap" rel="stylesheet"/>
  <link rel="stylesheet" href="css/style.css"/>`;

// ─── Shared nav ───────────────────────────────────────────────────────────────
function nav(active: string) {
  const links = [
    { label: "What We Do", href: "what-we-do.html" },
    { label: "Investment Thesis", href: "investment-thesis.html" },
    { label: "Our Approach", href: "our-approach.html" },
    { label: "Strategy", href: "index.html#strategy" },
    { label: "Contact", href: "index.html#contact" },
  ];
  return `<nav class="site-nav" id="site-nav">
  <div class="nav-inner">
    <a href="index.html" class="nav-logo">
      <img src="images/pgi-logo.png" alt="PGI" class="nav-logo-img"/>
      <div class="nav-logo-text">
        <span class="nav-brand">Pangea Global</span>
        <span class="nav-sub">Investments</span>
      </div>
    </a>
    <div class="nav-links">
      ${links.map(l => `<a href="${l.href}" class="nav-link${active === l.label ? " nav-link--active" : ""}">${l.label}</a>`).join("\n      ")}
    </div>
    <a href="index.html#contact" class="btn-inquire">Inquire</a>
    <button class="nav-hamburger" onclick="toggleMenu()" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
  <div class="nav-mobile" id="nav-mobile">
    ${links.map(l => `<a href="${l.href}" class="nav-mobile-link">${l.label}</a>`).join("\n    ")}
    <a href="index.html#contact" class="btn-inquire btn-inquire--mobile">Inquire</a>
    <p class="nav-mobile-footer">Toronto · Nairobi · Lagos</p>
  </div>
</nav>`;
}

// ─── Shared footer ────────────────────────────────────────────────────────────
const footer = `<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-grid">
      <div class="footer-brand">
        <p class="footer-brand-name">Invest<span>Pangea</span></p>
        <p class="footer-brand-desc">An Africa-focused financial inclusion platform deploying structured private capital into the institutions building formal financial access across the continent.</p>
      </div>
      <div>
        <p class="footer-col-head">Platform</p>
        <div class="footer-links">
          <a href="what-we-do.html" class="footer-link">What We Do</a>
          <a href="our-approach.html" class="footer-link">Our Approach</a>
          <a href="investment-thesis.html" class="footer-link">Investment Themes</a>
          <a href="investment-thesis.html" class="footer-link">The Market</a>
        </div>
      </div>
      <div>
        <p class="footer-col-head">Investment Management</p>
        <div class="footer-links">
          <a href="index.html#contact" class="footer-link">PGI Fund</a>
          <a href="index.html#strategy" class="footer-link">Investment Strategy</a>
          <a href="index.html#contact" class="footer-link">For Investors</a>
          <a href="index.html#contact" class="footer-link">Investor Enquiries</a>
        </div>
      </div>
      <div>
        <p class="footer-col-head">Connect</p>
        <div class="footer-links">
          <a href="index.html#contact" class="footer-link">Contact</a>
          <a href="mailto:hello@investpangea.com" class="footer-link">hello@investpangea.com</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener" class="footer-link">LinkedIn</a>
        </div>
      </div>
    </div>
    <div class="footer-divider"></div>
    <div class="footer-bottom">
      <p>© 2026 Pangea Global Investments. All rights reserved.</p>
      <p>Toronto · Nairobi · Lagos</p>
    </div>
    <p class="footer-legal">This website is for informational purposes only and does not constitute an offer to sell or a solicitation of an offer to buy any securities or investment products. Investment in private credit involves significant risks, including the risk of loss of principal. Past performance is not indicative of future results. Nothing on this website should be construed as investment, legal, tax, or regulatory advice. Prospective investors should conduct their own due diligence and consult independent professional advisors.</p>
  </div>
</footer>`;

// ─── Shared JS ────────────────────────────────────────────────────────────────
const sharedJS = `<script>
function toggleMenu(){
  var m=document.getElementById('nav-mobile');
  var n=document.getElementById('site-nav');
  m.classList.toggle('open');
  n.classList.toggle('menu-open');
}
window.addEventListener('scroll',function(){
  var n=document.getElementById('site-nav');
  if(window.scrollY>40) n.classList.add('scrolled'); else n.classList.remove('scrolled');
});
document.addEventListener('DOMContentLoaded',function(){
  var els=document.querySelectorAll('.fade-up');
  if(!els.length) return;
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting) e.target.classList.add('in-view'); });
  },{threshold:0.1});
  els.forEach(function(el){ obs.observe(el); });
});
</script>`;

// ─── CSS ─────────────────────────────────────────────────────────────────────
const css = `/* ── Reset ─────────────────────────────────────── */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;}
body{font-family:'Inter',sans-serif;font-weight:400;background:hsl(220,30%,97%);color:hsl(226,60%,10%);-webkit-font-smoothing:antialiased;}
h1,h2,h3,h4,h5{font-family:'Playfair Display',serif;font-weight:400;}
a{text-decoration:none;color:inherit;}
button{cursor:pointer;background:none;border:none;font-family:inherit;}
img{max-width:100%;display:block;}

/* ── Tokens ─────────────────────────────────────── */
:root{
  --bg:hsl(220,30%,97%);
  --fg:hsl(226,60%,10%);
  --card:#fff;
  --primary:hsl(226,72%,18%);
  --primary-fg:#fff;
  --muted-fg:hsl(220,15%,48%);
  --border:hsl(220,18%,88%);
  --gold:hsl(43,52%,55%);
  --gold-light:hsl(43,62%,65%);
  --hero-bg:hsl(226,72%,14%);
  --surface:hsl(220,22%,95%);
  --green:hsl(226,72%,18%);
}

/* ── Layout ─────────────────────────────────────── */
.container{max-width:1280px;margin:0 auto;padding:0 3rem;}
@media(max-width:768px){.container{padding:0 1.5rem;}}

/* ── Scrollbar ──────────────────────────────────── */
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-track{background:var(--bg);}
::-webkit-scrollbar-thumb{background:rgba(27,49,120,.3);border-radius:3px;}

/* ── Animations ─────────────────────────────────── */
.fade-up{opacity:0;transform:translateY(28px);transition:opacity .8s ease,transform .8s ease;}
.fade-up.in-view{opacity:1;transform:translateY(0);}
.fade-up[data-delay="1"]{transition-delay:80ms;}
.fade-up[data-delay="2"]{transition-delay:160ms;}
.fade-up[data-delay="3"]{transition-delay:260ms;}
.fade-up[data-delay="4"]{transition-delay:380ms;}
.fade-up[data-delay="5"]{transition-delay:480ms;}

/* ── Navigation ─────────────────────────────────── */
.site-nav{position:fixed;top:0;left:0;right:0;z-index:999;background:rgba(255,255,255,.9);backdrop-filter:blur(10px);border-bottom:1px solid transparent;transition:border-color .3s,background .3s;}
.site-nav.scrolled{background:#fff;border-bottom-color:var(--border);box-shadow:0 1px 8px rgba(0,0,0,.06);}
.nav-inner{max-width:1280px;margin:0 auto;padding:0 3rem;height:72px;display:flex;align-items:center;justify-content:space-between;position:relative;}
@media(max-width:768px){.nav-inner{padding:0 1.5rem;}}
.nav-logo{display:flex;align-items:center;gap:.6rem;flex-shrink:0;}
.nav-logo-img{width:52px;height:52px;object-fit:contain;}
.nav-logo-text{display:flex;flex-direction:column;line-height:1.2;}
.nav-brand{font-family:'Playfair Display',serif;font-size:.95rem;font-weight:500;color:var(--fg);letter-spacing:.01em;}
.nav-sub{font-size:.6rem;letter-spacing:.16em;text-transform:uppercase;color:var(--muted-fg);}
.nav-links{display:flex;align-items:center;gap:2rem;position:absolute;left:50%;transform:translateX(-50%);}
@media(max-width:900px){.nav-links{display:none;}}
.nav-link{font-size:.82rem;font-weight:500;color:var(--muted-fg);transition:color .2s;position:relative;padding-bottom:2px;}
.nav-link::after{content:'';position:absolute;bottom:-3px;left:0;width:0;height:1.5px;background:var(--primary);transition:width .25s ease;}
.nav-link:hover,.nav-link--active{color:var(--fg);}
.nav-link--active::after,.nav-link:hover::after{width:100%;}
.btn-inquire{font-size:.72rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;background:var(--primary);color:#fff;padding:.55rem 1.1rem;border-radius:2px;transition:background .2s;white-space:nowrap;}
.btn-inquire:hover{background:hsl(226,55%,26%);}
@media(max-width:900px){.btn-inquire:not(.btn-inquire--mobile){display:none;}}
.btn-inquire--mobile{display:block;margin:1.5rem 0 0;padding:.75rem 1.5rem;text-align:center;border-radius:2px;}
.nav-hamburger{display:none;flex-direction:column;gap:5px;padding:4px;background:none;border:none;}
@media(max-width:900px){.nav-hamburger{display:flex;}}
.nav-hamburger span{display:block;width:22px;height:2px;background:var(--fg);border-radius:1px;transition:all .3s;}
.nav-mobile{display:none;flex-direction:column;padding:1.5rem 1.5rem 2rem;background:#fff;border-top:1px solid var(--border);}
.site-nav.menu-open .nav-mobile{display:flex;}
.nav-mobile-link{font-family:'Playfair Display',serif;font-size:1.4rem;padding:1rem 0;border-bottom:1px solid var(--border);color:var(--fg);}
.nav-mobile-footer{font-size:.68rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted-fg);margin-top:2rem;}

/* ── Hero ───────────────────────────────────────── */
.hero{position:relative;overflow:hidden;background:var(--hero-bg);padding-top:72px;}
.hero-slide{display:none;min-height:86vh;position:relative;align-items:flex-end;}
.hero-slide.active{display:flex;}
.hero-bg-img{position:absolute;inset:0;background-size:cover;background-position:center;z-index:0;}
.hero-overlay{position:absolute;inset:0;background:linear-gradient(to right,hsl(226,72%,8%,.9) 0%,hsl(226,72%,8%,.55) 55%,hsl(226,72%,8%,.3) 100%);z-index:1;}
.hero-content{position:relative;z-index:2;max-width:1280px;margin:0 auto;padding:5rem 3rem 3.5rem;width:100%;}
@media(max-width:768px){.hero-content{padding:4rem 1.5rem 2.5rem;}}
.hero-overline{display:flex;align-items:center;gap:.75rem;margin-bottom:2.5rem;}
.hero-overline-line{width:2rem;height:1px;background:hsla(43,52%,55%,.7);}
.hero-overline-text{font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);}
.hero-h1{font-family:'Playfair Display',serif;font-weight:400;font-size:clamp(2.8rem,6vw,5.5rem);letter-spacing:-.01em;line-height:1.08;color:hsl(45,30%,96%);margin-bottom:2rem;max-width:640px;}
.hero-h1 .italic{font-style:italic;color:var(--gold);}
.hero-rule{width:2.5rem;height:2px;background:hsla(43,52%,55%,.6);margin-bottom:1.5rem;}
.hero-body{font-size:clamp(.88rem,1.3vw,1rem);font-weight:300;line-height:1.72;max-width:520px;color:hsl(45,15%,78%);margin-bottom:2.5rem;}
.hero-btns{display:flex;flex-wrap:wrap;gap:1rem;margin-bottom:3rem;}
.btn-gold{display:inline-block;background:var(--gold);color:hsl(45,20%,12%);padding:.85rem 1.75rem;font-size:.85rem;font-weight:600;letter-spacing:.04em;border-radius:2px;border:none;transition:background .25s;cursor:pointer;}
.btn-gold:hover{background:var(--gold-light);}
.btn-outline-light{display:inline-block;background:transparent;color:hsl(45,20%,82%);padding:.85rem 1.75rem;font-size:.85rem;font-weight:400;letter-spacing:.04em;border-radius:2px;border:1.5px solid hsla(45,20%,75%,.4);transition:border-color .25s,color .25s;}
.btn-outline-light:hover{border-color:hsla(45,30%,90%,.75);color:hsl(45,30%,95%);}
.hero-controls{display:flex;align-items:center;gap:1.5rem;padding-bottom:1.5rem;}
.hero-arrows{display:flex;gap:.35rem;}
.hero-arrow{width:44px;height:44px;border-radius:4px;border:1px solid hsla(45,20%,75%,.2);background:hsla(226,72%,16%,.5);backdrop-filter:blur(8px);color:hsl(45,20%,65%);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s;}
.hero-arrow:hover{background:hsla(226,72%,22%,.7);border-color:hsla(43,52%,55%,.4);color:var(--gold);}
.hero-tabs{display:flex;align-items:center;}
.hero-tab{display:flex;flex-direction:column;align-items:center;gap:6px;padding:0 .75rem;background:none;border:none;cursor:pointer;}
.hero-tab-line{width:2.5rem;height:2px;border-radius:1px;background:hsla(45,20%,75%,.22);transition:background .3s;}
.hero-tab.active .hero-tab-line{background:var(--gold);}
.hero-tab-label{font-size:.6rem;letter-spacing:.12em;text-transform:uppercase;color:hsl(45,15%,48%);transition:color .3s;}
.hero-tab.active .hero-tab-label{color:var(--gold);font-weight:600;}
.hero-counter{font-size:.68rem;color:hsl(45,15%,45%);letter-spacing:.06em;margin-left:auto;}
.hero-counter span{color:hsl(45,30%,72%);font-weight:500;}
.hero-abstract{display:none;min-height:86vh;position:relative;background:var(--hero-bg);}
.hero-abstract.active{display:flex;align-items:flex-end;}
.hero-abstract-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 20% 50%,hsla(226,55%,35%,.3) 0%,transparent 60%),radial-gradient(ellipse at 80% 80%,hsla(226,72%,8%,.5) 0%,transparent 50%);z-index:0;}
.stats-bar{border-top:1px solid hsla(45,20%,75%,.15);background:hsla(226,72%,11%,.7);backdrop-filter:blur(8px);}
.stats-bar-inner{max-width:1280px;margin:0 auto;padding:0 3rem;display:grid;grid-template-columns:repeat(4,1fr);}
@media(max-width:768px){.stats-bar-inner{padding:0 1.5rem;grid-template-columns:repeat(2,1fr);}}
.stat-item{padding:1.75rem 2rem 1.75rem 0;border-right:1px solid hsla(45,20%,75%,.12);}
.stat-item:first-child{padding-left:0;}
.stat-item:last-child{border-right:none;}
.stat-value{font-family:'Playfair Display',serif;font-size:clamp(1.5rem,2.5vw,2rem);color:hsl(45,30%,95%);line-height:1.1;margin-bottom:.35rem;}
.stat-label{font-size:.68rem;color:hsl(45,12%,58%);line-height:1.5;}

/* ── Section commons ────────────────────────────── */
.section{padding:6rem 0;position:relative;}
.section--dark{background:var(--hero-bg);}
.section--surface{background:var(--surface);}
.section-border-top-fade{position:relative;}
.section-border-top-fade::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);}
.section-border-bottom-fade::after{content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--border),transparent);}
.overline{font-size:.7rem;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--muted-fg);display:block;margin-bottom:0;}
.overline--gold{color:var(--gold);}
.green-rule{width:2.5rem;height:2px;background:var(--primary);border-radius:1px;display:block;}
.section-h2{font-size:clamp(2rem,3.8vw,3.25rem);line-height:1.1;letter-spacing:-.015em;}
.section-h2 .italic{font-style:italic;}
.pull-quote{font-family:'Lora',serif;font-style:italic;line-height:1.65;}

/* ── Problem ────────────────────────────────────── */
.problem-grid{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:start;}
@media(max-width:900px){.problem-grid{grid-template-columns:1fr;}}
.problem-body{font-size:.9375rem;line-height:1.75;color:var(--muted-fg);margin-bottom:1.25rem;}
.problem-quote{border-left:3px solid var(--primary);padding-left:1.5rem;margin-top:2.5rem;}
.stat-card{background:#fff;border:1px solid var(--border);border-left:3px solid var(--primary);border-radius:6px;padding:2rem 2rem 2rem 1.75rem;box-shadow:0 1px 4px rgba(27,49,120,.04),0 4px 16px rgba(27,49,120,.05);margin-bottom:1rem;}
.stat-card-value{font-family:'Playfair Display',serif;font-size:clamp(2.75rem,5vw,4rem);line-height:1;letter-spacing:-.02em;color:var(--primary);font-weight:500;}
.stat-card-label{font-size:.875rem;font-weight:500;color:var(--fg);margin-top:.75rem;}
.stat-card-note{font-size:.78rem;color:var(--muted-fg);margin-top:.25rem;}

/* ── Pillar cards ────────────────────────────────── */
.pillar-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.25rem;}
@media(max-width:900px){.pillar-grid{grid-template-columns:1fr;}}
.pillar-card{background:#fff;border:1px solid var(--border);border-radius:6px;padding:2rem;box-shadow:0 1px 3px rgba(27,49,120,.04);}
.pillar-num{font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:var(--muted-fg);margin-bottom:1.25rem;display:block;}
.pillar-rule{width:2rem;height:2px;background:var(--primary);margin-bottom:1.25rem;display:block;}
.pillar-title{font-size:1.375rem;letter-spacing:-.01em;line-height:1.25;color:var(--fg);margin-bottom:1rem;}
.pillar-body{font-size:.875rem;line-height:1.7;color:var(--muted-fg);}
.approach-bottom{display:grid;grid-template-columns:1fr 1fr;gap:3rem;border-top:1px solid var(--border);padding-top:3.5rem;margin-top:5rem;}
@media(max-width:900px){.approach-bottom{grid-template-columns:1fr;}}
.approach-attr-row{display:flex;gap:2.5rem;border-top:1px solid var(--border);padding-top:1.5rem;margin-top:2rem;flex-wrap:wrap;}
.approach-attr-label{font-size:.78rem;font-weight:600;letter-spacing:.04em;color:var(--primary);text-transform:uppercase;display:block;}
.approach-attr-cap{font-size:.78rem;color:var(--muted-fg);margin-top:.25rem;}

/* ── Strategy ────────────────────────────────────── */
.strategy-grid{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:hsl(226,55%,18%);border:1px solid hsla(226,40%,28%,.5);margin-bottom:5rem;}
@media(max-width:768px){.strategy-grid{grid-template-columns:1fr;}}
.strategy-card{padding:2.5rem;background:hsla(226,65%,22%,.55);border:1px solid hsla(226,40%,30%,.3);transition:background .4s;}
.strategy-card:hover{background:hsla(226,65%,24%,.75);}
.strategy-num{font-size:.7rem;font-weight:600;letter-spacing:.22em;color:var(--gold);opacity:.9;margin-bottom:1.25rem;display:block;}
.strategy-title{font-size:clamp(1.25rem,2vw,1.6rem);letter-spacing:-.01em;line-height:1.2;color:hsl(45,30%,93%);margin-bottom:.75rem;}
.strategy-body{font-size:.84rem;line-height:1.75;color:hsl(226,15%,65%);}
.strategy-quote{border:1px solid hsla(43,52%,55%,.22);background:hsla(226,55%,18%,.6);padding:3rem 2.5rem;position:relative;max-width:48rem;margin:0 auto;text-align:center;}
.strategy-quote-corner{position:absolute;width:1.5rem;height:1.5rem;}
.strategy-quote-corner--tl{top:0;left:0;border-top:1.5px solid hsla(43,52%,55%,.55);border-left:1.5px solid hsla(43,52%,55%,.55);}
.strategy-quote-corner--tr{top:0;right:0;border-top:1.5px solid hsla(43,52%,55%,.55);border-right:1.5px solid hsla(43,52%,55%,.55);}
.strategy-quote-corner--bl{bottom:0;left:0;border-bottom:1.5px solid hsla(43,52%,55%,.55);border-left:1.5px solid hsla(43,52%,55%,.55);}
.strategy-quote-corner--br{bottom:0;right:0;border-bottom:1.5px solid hsla(43,52%,55%,.55);border-right:1.5px solid hsla(43,52%,55%,.55);}

/* ── Impact & Return ─────────────────────────────── */
.impact-header{font-style:italic;}
.impact-header span{font-style:normal;color:var(--primary);}
.impact-body-grid{display:grid;grid-template-columns:1fr 1fr;gap:5rem;margin-bottom:5rem;}
@media(max-width:900px){.impact-body-grid{grid-template-columns:1fr;gap:2rem;}}
.impact-body-quote{border-left:3px solid var(--primary);padding-left:1.5rem;display:flex;align-items:center;}
.premium-row{display:grid;grid-template-columns:1fr 2fr;gap:2rem;padding:2rem 0;border-bottom:1px solid var(--border);}
.premium-label{display:flex;align-items:flex-start;gap:1rem;}
.premium-bar{flex-shrink:0;margin-top:.35rem;width:3px;height:1.5rem;background:var(--primary);border-radius:2px;}
.premium-title{font-family:'Playfair Display',serif;font-size:clamp(1.1rem,1.8vw,1.45rem);line-height:1.25;color:var(--fg);}
.premium-desc{font-size:.875rem;line-height:1.8;color:var(--muted-fg);display:flex;align-items:center;}
@media(max-width:768px){.premium-row{grid-template-columns:1fr;}}

/* ── Contact ─────────────────────────────────────── */
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:6rem;}
@media(max-width:900px){.contact-grid{grid-template-columns:1fr;gap:3rem;}}
.contact-line{display:flex;align-items:baseline;gap:.75rem;padding:.6rem 0;border-bottom:1px solid var(--border);}
.contact-line-label{font-size:.7rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted-fg);min-width:9rem;flex-shrink:0;}
.contact-line-value{font-size:.875rem;color:var(--fg);transition:color .2s;}
.contact-line-value:hover{color:var(--primary);}
.contact-form-card{background:#fff;border:1px solid var(--border);border-radius:.5rem;padding:2.5rem;}
.form-title{font-family:'Playfair Display',serif;font-size:1.35rem;color:var(--fg);margin-bottom:1.75rem;padding-bottom:1.25rem;border-bottom:1px solid var(--border);}
.form-group{margin-bottom:1.5rem;}
.form-label{display:block;font-size:.72rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--muted-fg);margin-bottom:.5rem;}
.form-input{display:block;width:100%;padding:.7rem .875rem;font-family:'Inter',sans-serif;font-size:.875rem;color:var(--fg);background:#fff;border:1px solid var(--border);border-radius:.375rem;outline:none;transition:border-color .2s,box-shadow .2s;}
.form-input:focus{border-color:var(--primary);box-shadow:0 0 0 3px hsla(226,72%,18%,.1);}
textarea.form-input{resize:none;padding-top:.75rem;}
.btn-submit{width:100%;padding:.875rem 1.5rem;background:var(--primary);color:#fff;font-family:'Inter',sans-serif;font-size:.78rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;border:none;border-radius:.375rem;cursor:pointer;transition:background .2s;}
.btn-submit:hover{background:hsl(226,55%,26%);}

/* ── Footer ─────────────────────────────────────── */
.site-footer{background:var(--hero-bg);}
.footer-inner{max-width:1280px;margin:0 auto;padding:4rem 3rem 2.5rem;}
@media(max-width:768px){.footer-inner{padding:3rem 1.5rem 2rem;}}
.footer-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:3rem;margin-bottom:3.5rem;}
@media(max-width:900px){.footer-grid{grid-template-columns:1fr 1fr;gap:2rem;}}
@media(max-width:600px){.footer-grid{grid-template-columns:1fr;}}
.footer-brand-name{font-family:'Playfair Display',serif;font-size:1.15rem;font-weight:500;color:hsl(45,30%,96%);letter-spacing:.01em;margin-bottom:1rem;}
.footer-brand-name span{color:var(--gold);}
.footer-brand-desc{font-size:.8rem;line-height:1.75;color:hsl(45,12%,58%);max-width:220px;}
.footer-col-head{font-size:.65rem;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:hsl(45,30%,88%);margin-bottom:1.25rem;}
.footer-links{display:flex;flex-direction:column;gap:.75rem;}
.footer-link{font-size:.85rem;color:hsl(45,15%,70%);transition:color .2s;}
.footer-link:hover{color:hsl(45,30%,95%);}
.footer-divider{height:1px;background:hsla(45,20%,75%,.12);margin-bottom:1.5rem;}
.footer-bottom{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:2rem;}
.footer-bottom p{font-size:.72rem;color:hsl(45,12%,48%);letter-spacing:.02em;}
.footer-legal{font-size:.68rem;line-height:1.8;color:hsl(45,10%,40%);max-width:900px;}

/* ── Sub-page hero ───────────────────────────────── */
.page-hero{background:var(--hero-bg);padding:9rem 0 5rem;position:relative;}
.page-hero-inner{max-width:1280px;margin:0 auto;padding:0 3rem;}
@media(max-width:768px){.page-hero-inner{padding:0 1.5rem;}}
.page-hero-overline{display:flex;align-items:center;gap:.75rem;margin-bottom:2rem;}
.page-hero h1{font-size:clamp(2.5rem,5vw,4.5rem);line-height:1.1;color:hsl(45,30%,96%);max-width:700px;}
.page-hero h1 .italic{font-style:italic;color:var(--gold);}
.page-hero-body{font-size:clamp(.88rem,1.2vw,.975rem);line-height:1.8;color:hsl(45,15%,72%);max-width:520px;margin-top:1.5rem;}

/* ── What We Do ──────────────────────────────────── */
.services-grid{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;}
@media(max-width:768px){.services-grid{grid-template-columns:1fr;}}
.service-card{background:#fff;border:1px solid var(--border);border-radius:6px;padding:2rem;box-shadow:0 1px 3px rgba(27,49,120,.04);}
.service-num{font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:var(--muted-fg);margin-bottom:1rem;display:block;}
.service-rule{width:2rem;height:2px;background:var(--primary);margin-bottom:1rem;display:block;}
.service-title{font-size:1.35rem;color:var(--fg);margin-bottom:.75rem;line-height:1.25;}
.service-body{font-size:.875rem;line-height:1.75;color:var(--muted-fg);}
.credit-table{width:100%;border-collapse:collapse;font-size:.875rem;}
.credit-table th{font-size:.68rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted-fg);padding:.75rem 1rem;text-align:left;border-bottom:2px solid var(--border);}
.credit-table td{padding:.875rem 1rem;border-bottom:1px solid var(--border);color:var(--fg);vertical-align:top;}
.credit-table tr:hover td{background:var(--surface);}
.wwd-section-grid{display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:start;}
@media(max-width:900px){.wwd-section-grid{grid-template-columns:1fr;gap:3rem;}}
.barriers-list{list-style:none;}
.barriers-list li{padding:1rem 0;border-bottom:1px solid var(--border);font-size:.9rem;line-height:1.7;color:var(--muted-fg);display:flex;gap:.75rem;}
.barriers-list li::before{content:'';flex-shrink:0;margin-top:.55rem;width:6px;height:6px;border-radius:50%;background:var(--primary);}

/* ── Our Approach page ───────────────────────────── */
.approach-pillars-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;}
@media(max-width:900px){.approach-pillars-grid{grid-template-columns:1fr 1fr;}}
@media(max-width:600px){.approach-pillars-grid{grid-template-columns:1fr;}}
.approach-pillar{background:#fff;border:1px solid var(--border);border-radius:6px;padding:2rem;box-shadow:0 1px 3px rgba(27,49,120,.04);}
.approach-pillar-icon{width:40px;height:40px;border-radius:8px;background:hsla(226,72%,18%,.08);display:flex;align-items:center;justify-content:center;margin-bottom:1.25rem;}
.approach-pillar-icon svg{width:20px;height:20px;stroke:var(--primary);stroke-width:1.5;fill:none;}
.approach-pillar-title{font-size:1.1rem;letter-spacing:-.01em;color:var(--fg);margin-bottom:.75rem;}
.approach-pillar-body{font-size:.84rem;line-height:1.7;color:var(--muted-fg);}

/* ── Investment Thesis page ─────────────────────── */
.vertical-grid{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;}
@media(max-width:768px){.vertical-grid{grid-template-columns:1fr;}}
.vertical-card{background:#fff;border:1px solid var(--border);border-radius:2px;padding:2rem;position:relative;}
.vertical-big-num{position:absolute;top:1.25rem;right:1.5rem;font-family:'Playfair Display',serif;font-size:2.5rem;color:var(--border);line-height:1;user-select:none;}
.vertical-tag{display:inline-flex;padding:.2rem .6rem;border-radius:2px;font-size:.58rem;font-family:'Inter',sans-serif;letter-spacing:.14em;text-transform:uppercase;font-weight:600;margin-bottom:1rem;}
.vertical-title{font-size:1.15rem;font-weight:400;line-height:1.35;color:var(--gold);padding-right:2rem;margin-bottom:.75rem;}
.vertical-body{font-size:.875rem;line-height:1.78;color:var(--muted-fg);}
.market-stats-grid{display:flex;flex-direction:column;}
.market-stat{padding:1.5rem 1.75rem;border-left:2px solid hsla(43,52%,55%,.4);background:hsla(226,72%,16%,.04);}
.market-stat-value{font-family:'Playfair Display',serif;font-size:clamp(1.8rem,3vw,2.4rem);color:hsl(45,30%,96%);line-height:1.1;margin-bottom:.5rem;}
.market-stat-label{font-size:.8rem;color:hsl(45,15%,68%);line-height:1.6;margin-bottom:.4rem;}
.market-stat-source{font-size:.65rem;letter-spacing:.06em;color:hsl(45,12%,45%);font-style:italic;}
.pgi-fund-card{background:hsl(226,72%,16%);border-radius:4px;padding:3rem;border:1px solid hsla(43,52%,55%,.15);}
@media(max-width:768px){.pgi-fund-card{padding:2rem;}}
.pgi-fund-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;}
@media(max-width:768px){.pgi-fund-grid{grid-template-columns:1fr;}}
.pgi-fund-attr{padding:1rem 0;border-bottom:1px solid hsla(45,20%,75%,.12);}
.pgi-fund-attr-label{font-size:.65rem;letter-spacing:.14em;text-transform:uppercase;color:hsl(45,15%,55%);margin-bottom:.35rem;}
.pgi-fund-attr-value{font-family:'Playfair Display',serif;font-size:1.05rem;color:hsl(45,25%,90%);}
.pgi-fund-attr-note{font-size:.75rem;color:hsl(45,12%,50%);margin-top:.2rem;}

@media(max-width:768px){
  .section{padding:4rem 0;}
  .premium-row{grid-template-columns:1fr;}
}
`;

// ─── Africa SVG ───────────────────────────────────────────────────────────────
const africaSVG = `<svg viewBox="0 0 340 520" fill="none" xmlns="http://www.w3.org/2000/svg" style="position:absolute;right:3%;top:45%;transform:translateY(-50%);width:clamp(200px,26vw,360px);height:auto;opacity:.18;pointer-events:none;z-index:1;">
  <path d="M120 20 C100 18,80 22,65 30 C50 38,40 52,35 68 C28 88,25 110,20 130 C15 152,10 172,12 192 C14 212,22 228,18 248 C14 268,8 285,14 305 C20 324,34 338,44 356 C56 376,64 396,78 414 C92 432,108 446,126 458 C144 470,162 478,180 484 C198 490,216 490,232 484 C248 478,260 466,270 452 C280 438,286 422,294 408 C304 390,316 374,318 356 C320 338,312 322,308 304 C304 286,304 268,300 250 C296 232,286 216,286 198 C286 180,294 163,292 145 C290 127,278 112,272 95 C266 78,265 60,254 46 C243 32,225 26,208 22 C191 18,170 16,150 16 C140 16,130 18,120 20 Z" fill="hsl(45,30%,95%)" opacity=".06"/>
  <path d="M120 20 C100 18,80 22,65 30 C50 38,40 52,35 68 C28 88,25 110,20 130 C15 152,10 172,12 192 C14 212,22 228,18 248 C14 268,8 285,14 305 C20 324,34 338,44 356 C56 376,64 396,78 414 C92 432,108 446,126 458 C144 470,162 478,180 484 C198 490,216 490,232 484 C248 478,260 466,270 452 C280 438,286 422,294 408 C304 390,316 374,318 356 C320 338,312 322,308 304 C304 286,304 268,300 250 C296 232,286 216,286 198 C286 180,294 163,292 145 C290 127,278 112,272 95 C266 78,265 60,254 46 C243 32,225 26,208 22 C191 18,170 16,150 16 C140 16,130 18,120 20 Z" stroke="hsl(45,30%,95%)" stroke-width="1.4" fill="none"/>
  <circle cx="155" cy="225" r="2.5" fill="hsl(43,52%,55%)" opacity=".8"/>
  <circle cx="218" cy="260" r="2" fill="hsl(43,52%,55%)" opacity=".65"/>
  <circle cx="142" cy="310" r="2" fill="hsl(43,52%,55%)" opacity=".55"/>
</svg>`;

// ─── index.html ───────────────────────────────────────────────────────────────
const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Pangea Global Investments — Africa Financial Inclusion Platform</title>
  <meta name="description" content="Pangea Global Investments is an Africa-focused financial inclusion platform deploying structured private capital into fintechs and entrepreneurs building formal financial access."/>
  ${sharedHead}
</head>
<body>
${nav("Home")}

<!-- ── HERO ────────────────────────────────────────────────────────── -->
<section class="hero">
  <!-- Slide 0: Toronto -->
  <div class="hero-slide active" id="slide-0">
    <div class="hero-bg-img" style="background-image:url('images/toronto.jpg');"></div>
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <div class="hero-overline"><div class="hero-overline-line"></div><span class="hero-overline-text">Toronto, Canada</span></div>
      <h1 class="hero-h1">Where Capital<br><span class="italic">Meets</span><br>African Ambition</h1>
      <div class="hero-rule"></div>
      <p class="hero-body">From Toronto, we source and structure capital from North America's deepest institutional markets, channelling it into Africa's most promising credit opportunities.</p>
      <div class="hero-btns">
        <a href="#approach" class="btn-gold">Our Platform</a>
        <a href="#contact" class="btn-outline-light">PGI Fund →</a>
      </div>
    </div>
  </div>

  <!-- Slide 1: Platform (abstract) -->
  <div class="hero-abstract" id="slide-1">
    <div class="hero-abstract-bg"></div>
    ${africaSVG}
    <div class="hero-content" style="position:relative;z-index:2;">
      <div class="hero-overline"><div class="hero-overline-line"></div><span class="hero-overline-text">Africa Financial Inclusion Platform</span></div>
      <h1 class="hero-h1">Capital That<br><span class="italic" style="color:var(--gold);">Opens Doors</span><br>Across Africa</h1>
      <div class="hero-rule"></div>
      <p class="hero-body">Pangea is an Africa-focused financial inclusion platform deploying structured private capital into the institutions, fintechs, and entrepreneurs that are building the formal financial system from the ground up.</p>
      <div class="hero-btns">
        <a href="#approach" class="btn-gold">Our Platform</a>
        <a href="#contact" class="btn-outline-light">PGI Fund →</a>
      </div>
    </div>
  </div>

  <!-- Slide 2: Nairobi -->
  <div class="hero-slide" id="slide-2">
    <div class="hero-bg-img" style="background-image:url('images/nairobi.jpg');"></div>
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <div class="hero-overline"><div class="hero-overline-line"></div><span class="hero-overline-text">Nairobi, Kenya</span></div>
      <h1 class="hero-h1">East Africa's<br>Financial<br><span class="italic">Frontier</span></h1>
      <div class="hero-rule"></div>
      <p class="hero-body">Nairobi is the gateway to East Africa's rapidly growing digital finance ecosystem — home to world-leading fintechs, a mobile-first population, and an emerging private credit market.</p>
      <div class="hero-btns">
        <a href="#approach" class="btn-gold">Our Platform</a>
        <a href="#contact" class="btn-outline-light">PGI Fund →</a>
      </div>
    </div>
  </div>

  <!-- Slide 3: Conviction (abstract) -->
  <div class="hero-abstract" id="slide-3">
    <div class="hero-abstract-bg"></div>
    ${africaSVG}
    <div class="hero-content" style="position:relative;z-index:2;">
      <div class="hero-overline"><div class="hero-overline-line"></div><span class="hero-overline-text">Toronto · Nairobi · Lagos</span></div>
      <h1 class="hero-h1">A Platform Built<br><span class="italic" style="color:hsl(45,55%,88%);">Around One Conviction</span></h1>
      <div class="hero-rule"></div>
      <p class="hero-body">Private credit as infrastructure for Africa's financial inclusion.</p>
      <div class="hero-btns">
        <a href="#thesis" class="btn-gold" style="background:hsl(45,30%,96%);color:hsl(210,20%,12%);">Explore the Thesis</a>
        <a href="#contact" class="btn-outline-light">Request Information →</a>
      </div>
    </div>
  </div>

  <!-- Slide 4: Lagos -->
  <div class="hero-slide" id="slide-4">
    <div class="hero-bg-img" style="background-image:url('images/lagos.jpg');"></div>
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <div class="hero-overline"><div class="hero-overline-line"></div><span class="hero-overline-text">Lagos, Nigeria</span></div>
      <h1 class="hero-h1">Africa's Largest<br><span class="italic">Credit</span><br>Opportunity</h1>
      <div class="hero-rule"></div>
      <p class="hero-body">Lagos anchors West Africa's financial future. With over 200 million people, 3% formal credit penetration, and a booming fintech sector, Nigeria represents the continent's most compelling investment thesis.</p>
      <div class="hero-btns">
        <a href="#approach" class="btn-gold">Our Platform</a>
        <a href="#contact" class="btn-outline-light">PGI Fund →</a>
      </div>
    </div>
  </div>

  <!-- Carousel controls (always visible, overlaid at bottom of hero) -->
  <div style="position:relative;z-index:10;background:transparent;">
    <div style="max-width:1280px;margin:0 auto;padding:0 3rem;">
      <div class="hero-controls">
        <div class="hero-arrows">
          <button class="hero-arrow" onclick="heroPrev()" aria-label="Previous">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button class="hero-arrow" onclick="heroNext()" aria-label="Next">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
        <div class="hero-tabs">
          <button class="hero-tab active" onclick="heroGoTo(0)"><div class="hero-tab-line"></div><span class="hero-tab-label">Toronto</span></button>
          <button class="hero-tab" onclick="heroGoTo(1)"><div class="hero-tab-line"></div><span class="hero-tab-label">Platform</span></button>
          <button class="hero-tab" onclick="heroGoTo(2)"><div class="hero-tab-line"></div><span class="hero-tab-label">Nairobi</span></button>
          <button class="hero-tab" onclick="heroGoTo(3)"><div class="hero-tab-line"></div><span class="hero-tab-label">Conviction</span></button>
          <button class="hero-tab" onclick="heroGoTo(4)"><div class="hero-tab-line"></div><span class="hero-tab-label">Lagos</span></button>
        </div>
        <div class="hero-counter"><span id="hero-current">01</span> / 05</div>
      </div>
    </div>
  </div>

  <!-- Stats bar -->
  <div class="stats-bar">
    <div class="stats-bar-inner">
      <div class="stat-item"><p class="stat-value">$330B+</p><p class="stat-label">Unmet Credit Demand Across Africa</p></div>
      <div class="stat-item"><p class="stat-value">3%</p><p class="stat-label">Formal Credit Penetration in Nigeria</p></div>
      <div class="stat-item"><p class="stat-value">1,000+</p><p class="stat-label">African Fintechs in Operation — and Growing</p></div>
      <div class="stat-item"><p class="stat-value">0.3%</p><p class="stat-label">Of Global Private Credit Deployed in Africa</p></div>
    </div>
  </div>
</section>

<!-- ── 01 THE PROBLEM ────────────────────────────────────────────────── -->
<section id="thesis" class="section section-border-top-fade section-border-bottom-fade" style="background:var(--bg);">
  <div class="container">
    <div class="problem-grid">
      <div>
        <span class="overline fade-up">01 — The Problem</span>
        <div class="green-rule fade-up" data-delay="1" style="margin:1.25rem 0 1.75rem;"></div>
        <h2 class="section-h2 fade-up" data-delay="2" style="margin-bottom:2rem;">The Credit Gap Is Structural. <span class="italic" style="color:var(--primary);">Not Cyclical.</span></h2>
        <p class="problem-body fade-up" data-delay="3">Africa has made remarkable progress in financial account ownership. Mobile money has connected hundreds of millions of people to the financial system for the first time. But account ownership is not the same as financial access. The real crisis — and the real opportunity — is the credit gap.</p>
        <p class="problem-body fade-up" data-delay="3">African banks are constrained by short-term deposit bases, rigid collateral requirements, and capital adequacy rules designed for a different kind of economy. Fintechs can reach the underserved, but they need debt capital to lend at scale. Private credit is the missing infrastructure.</p>
        <div class="problem-quote fade-up" data-delay="4">
          <blockquote class="pull-quote" style="font-size:clamp(1rem,1.7vw,1.2rem);color:var(--fg);">"Financial inclusion is not the nicest thing to do with private capital in Africa. It is the most commercially rational thing to do."</blockquote>
          <cite style="display:block;margin-top:.75rem;font-style:normal;font-size:.62rem;letter-spacing:.14em;text-transform:uppercase;color:var(--muted-fg);">— The Pangea Investment Thesis, 2026</cite>
        </div>
      </div>
      <div style="padding-top:4rem;">
        <div class="stat-card fade-up"><div class="stat-card-value">$331B</div><p class="stat-card-label">Estimated credit gap</p><p class="stat-card-note">across Sub-Saharan Africa</p></div>
        <div class="stat-card fade-up" data-delay="1"><div class="stat-card-value">54</div><p class="stat-card-label">African nations, one thesis</p><p class="stat-card-note">unified under financial inclusion</p></div>
        <div class="stat-card fade-up" data-delay="2"><div class="stat-card-value">2x</div><p class="stat-card-label">GDP growth vs. global avg.</p><p class="stat-card-note">driven by demographic expansion</p></div>
      </div>
    </div>
  </div>
</section>

<!-- ── 02 OUR APPROACH ───────────────────────────────────────────────── -->
<section id="approach" class="section section-border-top-fade section-border-bottom-fade" style="background:var(--bg);">
  <div class="container">
    <div style="max-width:672px;margin-bottom:4rem;">
      <span class="overline fade-up">02 — Our Approach</span>
      <div class="green-rule fade-up" data-delay="1" style="margin:1.25rem 0 1.75rem;"></div>
      <h2 class="section-h2 fade-up" data-delay="2" style="margin-bottom:1.5rem;">How Pangea Creates Value</h2>
      <p class="fade-up" data-delay="3" style="font-size:.9375rem;line-height:1.75;color:var(--muted-fg);">We do not invest in fintechs. We are the debt infrastructure behind them — the warehouse line that allows a Nigerian digital lender to grow from 5,000 to 50,000 borrowers.</p>
    </div>
    <div style="background:var(--surface);border-radius:8px;padding:2.5rem 2rem;margin-bottom:5rem;">
      <div class="pillar-grid">
        <div class="pillar-card fade-up"><span class="pillar-num">01</span><span class="pillar-rule"></span><h3 class="pillar-title">Contractual Returns</h3><p class="pillar-body">Our return is contractual, not equity-dependent. We are senior lenders to proven fintech operators — the coupon is fixed, the covenant is legal.</p></div>
        <div class="pillar-card fade-up" data-delay="1"><span class="pillar-num">02</span><span class="pillar-rule"></span><h3 class="pillar-title">Measurable Impact</h3><p class="pillar-body">Every loan we fund has a traceable end borrower. Impact is not a narrative — it is a data point. We report on it with the same rigour as financial returns.</p></div>
        <div class="pillar-card fade-up" data-delay="2"><span class="pillar-num">03</span><span class="pillar-rule"></span><h3 class="pillar-title">Institutional Discipline</h3><p class="pillar-body">We operate with the rigour of a tier-1 credit desk. Covenant packages, reporting standards, and legal frameworks built for institutional LPs.</p></div>
      </div>
    </div>
    <div class="approach-bottom">
      <div class="fade-up">
        <span class="green-rule" style="margin-bottom:1.25rem;"></span>
        <h3 style="font-size:clamp(1.5rem,2.6vw,2.25rem);letter-spacing:-.01em;line-height:1.2;color:var(--fg);">Financial Inclusion Is the <span class="italic" style="color:var(--primary);">Master Vertical</span></h3>
      </div>
      <div class="fade-up" data-delay="2">
        <p style="font-size:.9375rem;line-height:1.75;color:var(--muted-fg);margin-bottom:1.5rem;">Every major impact and return theme in African private credit flows through the financial inclusion thesis. We do not need to be a generalist to be diversified. We need to be a specialist in the right place.</p>
        <div class="approach-attr-row">
          <div><span class="approach-attr-label">Senior Secured</span><p class="approach-attr-cap">Position in capital stack</p></div>
          <div><span class="approach-attr-label">USD-denominated</span><p class="approach-attr-cap">Currency of facility agreements</p></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ── 03 STRATEGY ───────────────────────────────────────────────────── -->
<section id="strategy" class="section section--dark">
  <div class="container">
    <div style="max-width:640px;margin-bottom:5rem;">
      <span class="overline overline--gold fade-up">03 — Investment Strategy</span>
      <div style="width:2.5rem;height:2px;background:hsla(43,52%,55%,.6);margin:1.25rem 0 1.5rem;" class="fade-up" data-delay="1"></div>
      <h2 class="section-h2 fade-up" data-delay="2" style="color:hsl(45,30%,94%);margin-bottom:1rem;">Four Sectors. One Coherent Thesis.</h2>
      <p class="fade-up" data-delay="3" style="font-size:.875rem;line-height:1.7;color:hsl(226,20%,70%);">Financial inclusion is the trunk from which every other investment theme branches.</p>
    </div>
    <div class="strategy-grid">
      <div class="strategy-card fade-up"><span class="strategy-num">01</span><h3 class="strategy-title">Consumer Lending</h3><p class="strategy-body">Digital lenders extending credit to underserved households and micro-entrepreneurs. The front line of financial inclusion.</p></div>
      <div class="strategy-card fade-up" data-delay="1"><span class="strategy-num">02</span><h3 class="strategy-title">SME Finance</h3><p class="strategy-body">Working capital and growth financing for Africa's small businesses — the engine of job creation and economic mobility.</p></div>
      <div class="strategy-card fade-up" data-delay="2"><span class="strategy-num">03</span><h3 class="strategy-title">AgriFinance</h3><p class="strategy-body">Credit solutions for smallholder farmers and agricultural value chains, unlocking productivity and food security.</p></div>
      <div class="strategy-card fade-up" data-delay="3"><span class="strategy-num">04</span><h3 class="strategy-title">Climate &amp; Energy</h3><p class="strategy-body">Financing the transition to distributed energy access — solar, clean cooking, sustainable infrastructure.</p></div>
    </div>
    <div class="strategy-quote fade-up">
      <span class="strategy-quote-corner strategy-quote-corner--tl"></span>
      <span class="strategy-quote-corner strategy-quote-corner--tr"></span>
      <span class="strategy-quote-corner strategy-quote-corner--bl"></span>
      <span class="strategy-quote-corner strategy-quote-corner--br"></span>
      <p class="pull-quote" style="font-size:clamp(1rem,1.8vw,1.3rem);color:hsl(45,25%,86%);">"The gap is structural. The capital is scarce. The returns are contractual. The impact is measurable. The tailwinds are accelerating."</p>
    </div>
  </div>
</section>

<!-- ── 04 IMPACT & RETURN ─────────────────────────────────────────────── -->
<section class="section section-border-top-fade section-border-bottom-fade" style="background:var(--bg);">
  <div class="container">
    <div style="max-width:56rem;margin-bottom:5rem;">
      <span class="overline fade-up">04 — The Thesis</span>
      <div class="green-rule fade-up" data-delay="1" style="margin:1.25rem 0 1.75rem;"></div>
      <h2 class="impact-header section-h2 fade-up" data-delay="2" style="font-size:clamp(2.2rem,5vw,4.25rem);line-height:1.08;letter-spacing:-.015em;">Impact and Return <span>Are the Same Trade</span></h2>
    </div>
    <div class="impact-body-grid">
      <div class="fade-up"><p style="font-size:.9rem;line-height:1.85;color:var(--muted-fg);">The structural credit gap that creates impact — the absence of formal credit for underserved Africans — is precisely the gap that generates premium risk-adjusted returns for lenders who can navigate it. The complexity premium, the scarcity premium, and the DFI impact arbitrage all flow from the same underlying market dynamic.</p></div>
      <div class="impact-body-quote fade-up" data-delay="2"><p class="pull-quote" style="font-size:clamp(1rem,1.8vw,1.25rem);color:var(--fg);">"We do not trade return for impact. The thesis generates both."</p></div>
    </div>
    <div style="border-top:1px solid var(--border);">
      <div class="premium-row fade-up"><div class="premium-label"><div class="premium-bar"></div><h3 class="premium-title">Complexity Premium</h3></div><p class="premium-desc">Operating in markets where few institutional lenders have the expertise or infrastructure commands a structural yield advantage.</p></div>
      <div class="premium-row fade-up" data-delay="1"><div class="premium-label"><div class="premium-bar"></div><h3 class="premium-title">Scarcity Premium</h3></div><p class="premium-desc">Debt capital is scarce relative to the opportunity. Scarcity means terms, pricing, and covenant control favor the lender.</p></div>
      <div class="premium-row fade-up" data-delay="2"><div class="premium-label"><div class="premium-bar"></div><h3 class="premium-title">DFI Impact Arbitrage</h3></div><p class="premium-desc">Development finance institutions co-invest at concessional rates alongside commercial capital, directly enhancing risk-adjusted returns.</p></div>
    </div>
  </div>
</section>

<!-- ── 05 CONTACT ────────────────────────────────────────────────────── -->
<section id="contact" class="section section--surface section-border-top-fade">
  <div class="container">
    <div class="contact-grid">
      <div>
        <span class="overline fade-up">05 — Contact</span>
        <div class="green-rule fade-up" data-delay="1" style="margin:1.25rem 0 1.75rem;"></div>
        <h2 class="section-h2 fade-up" data-delay="2" style="margin-bottom:1.5rem;">Begin a Conversation</h2>
        <p class="fade-up" data-delay="3" style="font-size:.9rem;line-height:1.85;color:var(--muted-fg);margin-bottom:2.5rem;max-width:360px;">Pangea Global Investments Inc. is open to institutional investors, family offices, and accredited investors. We welcome inquiries from prospective LPs, DFI partners, and aligned co-investors.</p>
        <div class="fade-up" data-delay="4">
          <div class="contact-line"><span class="contact-line-label">Investor Relations</span><a href="mailto:partners@investpangea.com" class="contact-line-value">partners@investpangea.com</a></div>
          <div class="contact-line"><span class="contact-line-label">General</span><a href="mailto:info@pgi.fund" class="contact-line-value">info@pgi.fund</a></div>
        </div>
      </div>
      <div class="fade-up" data-delay="2">
        <div class="contact-form-card" id="contact-form-card">
          <h3 class="form-title">Investor Inquiry</h3>
          <form onsubmit="handleFormSubmit(event)">
            <div class="form-group"><label class="form-label">Full Name</label><input class="form-input" type="text" placeholder="Your full name" required/></div>
            <div class="form-group"><label class="form-label">Organization</label><input class="form-input" type="text" placeholder="Firm or institution" required/></div>
            <div class="form-group"><label class="form-label">Email Address</label><input class="form-input" type="email" placeholder="your@email.com" required/></div>
            <div class="form-group"><label class="form-label">Message</label><textarea class="form-input" rows="4" placeholder="Tell us about your interest or inquiry..." required></textarea></div>
            <button type="submit" class="btn-submit">Submit Inquiry</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</section>

${footer}

<script>
// ── Hero carousel ──────────────────────────────────────────────────────
var currentSlide = 0;
var totalSlides = 5;
var heroTimer;

function heroShow(idx) {
  for (var i = 0; i < totalSlides; i++) {
    var el = document.getElementById('slide-' + i);
    if (el) el.classList.remove('active');
  }
  var active = document.getElementById('slide-' + idx);
  if (active) active.classList.add('active');
  var tabs = document.querySelectorAll('.hero-tab');
  tabs.forEach(function(t, i) { t.classList.toggle('active', i === idx); });
  var c = document.getElementById('hero-current');
  if (c) c.textContent = String(idx + 1).padStart(2, '0');
  currentSlide = idx;
}

function heroNext() {
  clearInterval(heroTimer);
  heroShow((currentSlide + 1) % totalSlides);
  heroTimer = setInterval(function(){ heroShow((currentSlide + 1) % totalSlides); }, 6000);
}

function heroPrev() {
  clearInterval(heroTimer);
  heroShow((currentSlide - 1 + totalSlides) % totalSlides);
  heroTimer = setInterval(function(){ heroShow((currentSlide + 1) % totalSlides); }, 6000);
}

function heroGoTo(idx) {
  clearInterval(heroTimer);
  heroShow(idx);
  heroTimer = setInterval(function(){ heroShow((currentSlide + 1) % totalSlides); }, 6000);
}

heroTimer = setInterval(function(){ heroShow((currentSlide + 1) % totalSlides); }, 6000);

// ── Contact form ───────────────────────────────────────────────────────
function handleFormSubmit(e) {
  e.preventDefault();
  var card = document.getElementById('contact-form-card');
  card.innerHTML = '<div style="min-height:380px;display:flex;flex-direction:column;justify-content:center;"><div style="width:2.5rem;height:2px;background:var(--primary);margin-bottom:1.5rem;"></div><p style="font-family:Lora,serif;font-style:italic;font-size:2rem;line-height:1.2;color:var(--fg);margin-bottom:.75rem;">Thank you.</p><p style="font-size:.875rem;color:var(--muted-fg);">We will be in touch shortly.</p></div>';
}
</script>
${sharedJS}
</body>
</html>`;

// ─── what-we-do.html ─────────────────────────────────────────────────────────
const whatWeDoHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <title>What We Do — Pangea Global Investments</title>
  <meta name="description" content="Pangea Global Investments deploys structured private capital into Africa's financial inclusion ecosystem."/>
  ${sharedHead}
</head>
<body>
${nav("What We Do")}

<div class="page-hero">
  <div class="page-hero-inner">
    <div class="page-hero-overline"><div class="hero-overline-line"></div><span class="hero-overline-text">What We Do</span></div>
    <h1>Structured Capital for<br><span class="italic">Africa's Financial Inclusion</span><br>Ecosystem</h1>
    <p class="page-hero-body">Pangea deploys private credit into the institutions, fintechs, and entrepreneurs building formal financial access across Sub-Saharan Africa — with institutional rigour, measurable impact, and contractual returns.</p>
  </div>
</div>

<section class="section section-border-top-fade" style="background:var(--bg);">
  <div class="container">
    <div style="max-width:640px;margin-bottom:4rem;">
      <span class="overline fade-up">01 — Our Services</span>
      <div class="green-rule fade-up" data-delay="1" style="margin:1.25rem 0 1.75rem;"></div>
      <h2 class="section-h2 fade-up" data-delay="2">What We Offer</h2>
    </div>
    <div class="services-grid">
      <div class="service-card fade-up"><span class="service-num">01</span><span class="service-rule"></span><h3 class="service-title">Capital Deployment</h3><p class="service-body">We channel institutional and impact capital into structured debt facilities — warehouse lines, revolving credit, and term loans — for the fintechs, microfinance institutions, and SME lenders that are expanding formal financial access across West Africa and beyond.</p></div>
      <div class="service-card fade-up" data-delay="1"><span class="service-num">02</span><span class="service-rule"></span><h3 class="service-title">Ecosystem Engagement</h3><p class="service-body">We work alongside regulators, development finance institutions, and private sector partners to build the operating environment that enables financial inclusion at scale — from policy dialogue to market infrastructure development.</p></div>
      <div class="service-card fade-up" data-delay="2"><span class="service-num">03</span><span class="service-rule"></span><h3 class="service-title">Investor Access</h3><p class="service-body">Through our investment management platform at PGI Fund, we provide institutional investors — commercial, impact, and concessional — with structured access to Africa's private credit opportunity with institutional-grade reporting, governance, and risk management.</p></div>
      <div class="service-card fade-up" data-delay="3"><span class="service-num">04</span><span class="service-rule"></span><h3 class="service-title">Knowledge &amp; Insight</h3><p class="service-body">We publish research, data, and analysis on Africa's financial inclusion landscape — helping investors, policymakers, and practitioners make more informed decisions. Our cross-border lens, spanning Nigeria, West Africa, and North America, is central to how we think.</p></div>
    </div>
  </div>
</section>

<section class="section section--surface section-border-top-fade">
  <div class="container">
    <div class="wwd-section-grid">
      <div>
        <span class="overline fade-up">02 — The Opportunity</span>
        <div class="green-rule fade-up" data-delay="1" style="margin:1.25rem 0 1.75rem;"></div>
        <h2 class="section-h2 fade-up" data-delay="2" style="margin-bottom:1.5rem;">Africa's Credit Gap</h2>
        <p class="fade-up" data-delay="3" style="font-size:.9rem;line-height:1.85;color:var(--muted-fg);margin-bottom:2rem;">The $330B+ structural credit gap across Sub-Saharan Africa is not a temporary dislocation — it is the operating environment. Banks cannot serve it. Fintechs are positioned to close it. Private credit is the bridge.</p>
        <table class="credit-table fade-up" data-delay="4">
          <thead><tr><th>Market</th><th>Credit Gap</th><th>Opportunity</th></tr></thead>
          <tbody>
            <tr><td>Nigeria</td><td>$9B+ SME gap (IFC)</td><td>Largest fintech market in Africa</td></tr>
            <tr><td>Kenya</td><td>60% of SMEs underserved</td><td>Mobile-first financial ecosystem</td></tr>
            <tr><td>Ghana</td><td>35% formal credit penetration</td><td>Rapidly growing digital finance</td></tr>
            <tr><td>West Africa</td><td>$100B+ unmet demand</td><td>ECOWAS alignment accelerating</td></tr>
          </tbody>
        </table>
      </div>
      <div>
        <span class="overline fade-up">03 — Access Barriers</span>
        <div class="green-rule fade-up" data-delay="1" style="margin:1.25rem 0 1.75rem;"></div>
        <h2 class="section-h2 fade-up" data-delay="2" style="font-size:1.75rem;margin-bottom:1.5rem;">Why the Gap Persists</h2>
        <ul class="barriers-list fade-up" data-delay="3">
          <li>African banks are structurally constrained by short-term deposit bases and rigid collateral requirements designed for a different economy.</li>
          <li>Global private credit managers lack the on-the-ground expertise, relationships, and risk frameworks to deploy at scale in African markets.</li>
          <li>Development finance institutions fill part of the gap, but at concessional terms that do not crowd in commercial capital at the scale required.</li>
          <li>Currency risk, regulatory complexity, and limited exit liquidity have historically deterred institutional investors.</li>
          <li>Fintechs — the most effective channel for financial inclusion — cannot grow without a reliable source of debt capital to fund their loan books.</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--dark">
  <div class="container" style="max-width:720px;text-align:center;">
    <div class="strategy-quote fade-up">
      <span class="strategy-quote-corner strategy-quote-corner--tl"></span>
      <span class="strategy-quote-corner strategy-quote-corner--tr"></span>
      <span class="strategy-quote-corner strategy-quote-corner--bl"></span>
      <span class="strategy-quote-corner strategy-quote-corner--br"></span>
      <p class="pull-quote" style="font-size:clamp(1rem,1.8vw,1.3rem);color:hsl(45,25%,86%);">"Private credit is not an alternative to banks in Africa. It is the infrastructure that makes financial inclusion possible at scale."</p>
      <cite style="display:block;margin-top:1.5rem;font-style:normal;font-size:.62rem;letter-spacing:.14em;text-transform:uppercase;color:hsl(45,12%,45%);">— Pangea Global Investments</cite>
    </div>
  </div>
</section>

<section class="section section-border-top-fade" style="background:var(--bg);">
  <div class="container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:2rem;">
    <div>
      <h2 style="font-size:clamp(1.6rem,3vw,2.4rem);color:var(--fg);line-height:1.2;margin-bottom:.75rem;">Explore how we <span class="italic" style="color:var(--gold);">structure the opportunity</span></h2>
      <p style="font-size:.9rem;color:var(--muted-fg);line-height:1.7;max-width:480px;">Our investment thesis translates the credit gap into institutional-grade private credit instruments.</p>
    </div>
    <div style="display:flex;gap:1rem;flex-wrap:wrap;">
      <a href="investment-thesis.html" class="btn-gold">Investment Thesis</a>
      <a href="our-approach.html" style="display:inline-block;background:transparent;color:var(--muted-fg);padding:.85rem 1.75rem;font-size:.85rem;border-radius:2px;border:1.5px solid var(--border);transition:border-color .25s,color .25s;">Our Approach →</a>
    </div>
  </div>
</section>

${footer}
${sharedJS}
</body>
</html>`;

// ─── our-approach.html ───────────────────────────────────────────────────────
const ourApproachHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Our Approach — Pangea Global Investments</title>
  <meta name="description" content="How Pangea Global Investments structures private credit for Africa's financial inclusion opportunity."/>
  ${sharedHead}
</head>
<body>
${nav("Our Approach")}

<div class="page-hero">
  <div class="page-hero-inner">
    <div class="page-hero-overline"><div class="hero-overline-line"></div><span class="hero-overline-text">Our Approach</span></div>
    <h1>Private Credit as<br><span class="italic">Infrastructure</span></h1>
    <p class="page-hero-body">We do not invest in fintechs. We are the debt infrastructure behind them — the warehouse line that allows a Nigerian digital lender to grow from 5,000 to 50,000 borrowers.</p>
  </div>
</div>

<section class="section section-border-top-fade" style="background:var(--bg);">
  <div class="container">
    <div class="problem-grid">
      <div>
        <span class="overline fade-up">01 — How We Work</span>
        <div class="green-rule fade-up" data-delay="1" style="margin:1.25rem 0 1.75rem;"></div>
        <h2 class="section-h2 fade-up" data-delay="2" style="margin-bottom:1.5rem;">The Debt Investor's Lens</h2>
        <p class="problem-body fade-up" data-delay="3">Pangea structures senior secured debt facilities to proven operators — fintech lenders, microfinance institutions, and digital SME credit platforms — in West Africa and beyond.</p>
        <p class="problem-body fade-up" data-delay="3">Our facilities are USD-denominated, senior-secured, and covenant-rich. We sit at the top of the capital stack, with legal frameworks designed for institutional LPs.</p>
        <p class="problem-body fade-up" data-delay="4">Every borrower undergoes rigorous credit underwriting — operating history, portfolio quality, team assessment, regulatory compliance, and ESG alignment. We lend where we have conviction.</p>
      </div>
      <div style="padding-top:3rem;">
        <div class="stat-card fade-up"><div class="stat-card-value" style="font-size:1.5rem;letter-spacing:.02em;">Senior Secured</div><p class="stat-card-label">Position in capital stack</p><p class="stat-card-note">First priority claim on collateral and cash flows</p></div>
        <div class="stat-card fade-up" data-delay="1"><div class="stat-card-value" style="font-size:1.5rem;letter-spacing:.02em;">USD-Denominated</div><p class="stat-card-label">Currency of facility agreements</p><p class="stat-card-note">Eliminates FX exposure for international LPs</p></div>
        <div class="stat-card fade-up" data-delay="2"><div class="stat-card-value" style="font-size:1.5rem;letter-spacing:.02em;">Covenant-Rich</div><p class="stat-card-label">Institutional-grade legal protections</p><p class="stat-card-note">Designed to the standards of tier-1 credit desks</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--surface section-border-top-fade">
  <div class="container">
    <div style="max-width:640px;margin-bottom:4rem;">
      <span class="overline fade-up">02 — Our Pillars</span>
      <div class="green-rule fade-up" data-delay="1" style="margin:1.25rem 0 1.75rem;"></div>
      <h2 class="section-h2 fade-up" data-delay="2">Six Pillars of Our Approach</h2>
    </div>
    <div class="approach-pillars-grid">
      <div class="approach-pillar fade-up">
        <div class="approach-pillar-icon"><svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg></div>
        <h3 class="approach-pillar-title">Credit-First Underwriting</h3>
        <p class="approach-pillar-body">Every deployment decision is driven by credit analysis — portfolio quality, borrower track record, regulatory standing, covenant structure, and downside protection.</p>
      </div>
      <div class="approach-pillar fade-up" data-delay="1">
        <div class="approach-pillar-icon"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
        <h3 class="approach-pillar-title">Senior Secured Only</h3>
        <p class="approach-pillar-body">We do not take subordinated positions. Senior security means first claim on collateral, controlled waterfalls, and legal recourse designed for institutional LPs.</p>
      </div>
      <div class="approach-pillar fade-up" data-delay="2">
        <div class="approach-pillar-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div>
        <h3 class="approach-pillar-title">West Africa Focus</h3>
        <p class="approach-pillar-body">We build deep expertise in Nigeria first, then expand across ECOWAS. Concentrated focus yields better deal flow, relationships, and risk management.</p>
      </div>
      <div class="approach-pillar fade-up" data-delay="3">
        <div class="approach-pillar-icon"><svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></div>
        <h3 class="approach-pillar-title">DFI Partnership</h3>
        <p class="approach-pillar-body">We co-invest alongside development finance institutions — IFC, PROPARCO, FMO — whose concessional capital enhances our risk-adjusted returns and validates our pipeline.</p>
      </div>
      <div class="approach-pillar fade-up" data-delay="4">
        <div class="approach-pillar-icon"><svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
        <h3 class="approach-pillar-title">Impact Measurement</h3>
        <p class="approach-pillar-body">We report on impact with the same rigour as financial returns — number of borrowers enabled, gender breakdown, average loan size, and sector allocation tracked per facility.</p>
      </div>
      <div class="approach-pillar fade-up" data-delay="5">
        <div class="approach-pillar-icon"><svg viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg></div>
        <h3 class="approach-pillar-title">Recycling Structure</h3>
        <p class="approach-pillar-body">Revolving credit structures allow capital to be redeployed as borrowers repay — maximising impact per dollar deployed and improving portfolio yield over the fund lifecycle.</p>
      </div>
    </div>
  </div>
</section>

<section class="section section--dark">
  <div class="container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:2rem;">
    <div>
      <h2 style="font-size:clamp(1.6rem,3vw,2.4rem);color:hsl(45,30%,96%);line-height:1.2;margin-bottom:.75rem;">Ready to explore the <span class="italic" style="color:var(--gold);">investment thesis?</span></h2>
      <p style="font-size:.9rem;color:hsl(45,15%,65%);line-height:1.7;max-width:480px;">See how our approach translates into institutional-grade credit instruments across four sectors.</p>
    </div>
    <div style="display:flex;gap:1rem;flex-wrap:wrap;">
      <a href="investment-thesis.html" class="btn-gold">Investment Thesis</a>
      <a href="index.html#contact" class="btn-outline-light">Investor Enquiry →</a>
    </div>
  </div>
</section>

${footer}
${sharedJS}
</body>
</html>`;

// ─── investment-thesis.html ──────────────────────────────────────────────────
const investmentThesisHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Investment Thesis — Pangea Global Investments</title>
  <meta name="description" content="The Pangea Global Investments thesis: Africa's $330B credit gap is the most compelling private credit opportunity of the decade."/>
  ${sharedHead}
</head>
<body>
${nav("Investment Thesis")}

<div class="page-hero">
  <div class="page-hero-inner">
    <div class="page-hero-overline"><div class="hero-overline-line"></div><span class="hero-overline-text">Investment Thesis</span></div>
    <h1>Africa's Credit Gap Is<br><span class="italic">The Opportunity</span></h1>
    <p class="page-hero-body">A $330B structural gap. A continent of 1.4 billion people. 0.3% of global private credit deployed. The most compelling private credit opportunity of the decade.</p>
  </div>
</div>

<section class="section section-border-top-fade section-border-bottom-fade" style="background:var(--bg);">
  <div class="container">
    <div class="problem-grid">
      <div class="fade-up">
        <p style="font-family:'Playfair Display',serif;font-size:clamp(1.2rem,2vw,1.65rem);font-weight:400;line-height:1.55;color:var(--fg);">Every major impact and return theme in African private credit flows through the financial inclusion thesis.</p>
      </div>
      <div class="fade-up" data-delay="2">
        <p style="font-size:.95rem;line-height:1.82;color:var(--muted-fg);margin-bottom:2rem;">We do not need to be a generalist to be diversified. We need to be a specialist in the right place. Africa's structural credit gap is not a temporary dislocation — it is the operating environment. Our thesis is built for it.</p>
        <div style="display:flex;gap:2.5rem;flex-wrap:wrap;border-top:1px solid var(--border);padding-top:2rem;">
          <div><div style="width:1.25rem;height:2px;background:var(--gold);border-radius:1px;margin-bottom:.4rem;"></div><span style="font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted-fg);font-weight:500;">Specialist Focus</span></div>
          <div><div style="width:1.25rem;height:2px;background:var(--gold);border-radius:1px;margin-bottom:.4rem;"></div><span style="font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted-fg);font-weight:500;">Structural Opportunity</span></div>
          <div><div style="width:1.25rem;height:2px;background:var(--gold);border-radius:1px;margin-bottom:.4rem;"></div><span style="font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted-fg);font-weight:500;">Diversified Exposure</span></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" style="background:var(--bg);">
  <div class="container">
    <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:3.5rem;" class="fade-up">
      <div style="width:2rem;height:1px;background:hsla(43,52%,55%,.5);"></div>
      <span style="font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);">Investment Verticals</span>
    </div>
    <div class="vertical-grid">
      <div class="vertical-card fade-up"><span class="vertical-big-num">01</span><span class="vertical-tag" style="color:hsl(226,72%,60%);background:hsla(226,72%,14%,.08);border:1px solid hsla(226,72%,60%,.2);">CORE</span><h3 class="vertical-title">Fintech &amp; Digital Lending Infrastructure</h3><p class="vertical-body">Warehouse lines, working capital revolvers, and term loans to fintech lenders and digital credit platforms. Every $1M in debt capital enables 500–2,000 new loans to underserved borrowers. This is the engine of the thesis.</p></div>
      <div class="vertical-card fade-up" data-delay="1"><span class="vertical-big-num">02</span><span class="vertical-tag" style="color:var(--gold);background:hsla(43,52%,55%,.08);border:1px solid hsla(43,52%,55%,.2);">CROSS-CUTTING</span><h3 class="vertical-title">Gender Lens Investing</h3><p class="vertical-body">Women represent 55% of the global unbanked. Closing the gender credit gap is financial inclusion — executed with a gender lens. Facilities to women-led institutions and 2X Challenge-qualifying borrowers unlock DFI concessional capital.</p></div>
      <div class="vertical-card fade-up" data-delay="2"><span class="vertical-big-num">03</span><span class="vertical-tag" style="color:hsl(158,40%,45%);background:hsla(158,40%,45%,.08);border:1px solid hsla(158,40%,45%,.2);">ADJACENT</span><h3 class="vertical-title">Climate &amp; Energy Transition</h3><p class="vertical-body">Pay-as-you-go solar, mini-grids, and e-mobility are delivered via mobile-money-enabled micropayments — a fintech model at its core. Clean energy access and financial inclusion are the same transaction. 600 million Africans without electricity.</p></div>
      <div class="vertical-card fade-up" data-delay="3"><span class="vertical-big-num">04</span><span class="vertical-tag" style="color:hsl(158,40%,45%);background:hsla(158,40%,45%,.08);border:1px solid hsla(158,40%,45%,.2);">ADJACENT</span><h3 class="vertical-title">Agricultural Finance</h3><p class="vertical-body">80 million African farmers receive agricultural payments in cash. Digitising agricultural supply chains via agri-fintech is the next frontier of inclusion — and a large, underserved credit market.</p></div>
    </div>
  </div>
</section>

<section class="section section--dark">
  <div class="container">
    <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:3rem;" class="fade-up">
      <div style="width:2rem;height:1px;background:hsla(43,52%,55%,.5);"></div>
      <span style="font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);">PGI Fund</span>
    </div>
    <div class="pgi-fund-card fade-up">
      <div class="pgi-fund-grid">
        <div>
          <h2 style="font-size:clamp(1.6rem,3vw,2.4rem);color:hsl(45,30%,95%);line-height:1.15;margin-bottom:1.5rem;">The <span style="font-style:italic;color:var(--gold);">PGI Fund</span></h2>
          <p style="font-size:.9rem;line-height:1.82;color:hsl(45,15%,65%);margin-bottom:1.5rem;">PGI Fund is our institutional investment vehicle — a private credit fund deploying capital into senior secured debt facilities to fintech lenders and financial inclusion platforms across West Africa.</p>
          <p style="font-size:.9rem;line-height:1.82;color:hsl(45,15%,65%);">The Fund is structured for institutional LPs: quarterly reporting, independent administration, institutional-grade documentation, and a rigorous ESG and impact measurement framework.</p>
        </div>
        <div>
          <div class="pgi-fund-attr"><p class="pgi-fund-attr-label">Fund Type</p><p class="pgi-fund-attr-value">Private Credit — Senior Secured</p></div>
          <div class="pgi-fund-attr"><p class="pgi-fund-attr-label">Geography</p><p class="pgi-fund-attr-value">West Africa — Nigeria First</p></div>
          <div class="pgi-fund-attr"><p class="pgi-fund-attr-label">Currency</p><p class="pgi-fund-attr-value">USD-Denominated Facilities</p></div>
          <div class="pgi-fund-attr"><p class="pgi-fund-attr-label">Target LP Base</p><p class="pgi-fund-attr-value">Institutional, DFI, Family Office</p></div>
          <div class="pgi-fund-attr"><p class="pgi-fund-attr-label">Impact Framework</p><p class="pgi-fund-attr-value">IRIS+, 2X Challenge, TCFD</p><p class="pgi-fund-attr-note">Quarterly impact reporting to LPs</p></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--dark" style="border-top:1px solid hsla(45,20%,75%,.1);">
  <div class="container">
    <div class="problem-grid">
      <div class="fade-up">
        <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:2rem;"><div style="width:2rem;height:1px;background:hsla(43,52%,55%,.5);"></div><span style="font-size:.62rem;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);">The Market</span></div>
        <h2 style="font-size:clamp(2rem,3.5vw,3.2rem);line-height:1.12;color:hsl(45,30%,96%);margin-bottom:2.5rem;">Nigeria First.<br><span style="font-style:italic;color:var(--gold);">West Africa Next.</span><br>Pan-African by Design.</h2>
        <p style="font-size:.875rem;line-height:1.82;color:hsl(45,15%,65%);margin-bottom:1.5rem;">Nigeria is the largest economy in Africa, home to one-third of the continent's entire fintech market, and the most data-rich financial inclusion environment on the continent.</p>
        <p style="font-size:.875rem;line-height:1.82;color:hsl(45,15%,65%);margin-bottom:1.5rem;">Our West Africa anchor reflects a deliberate sequencing strategy. We build deep expertise, relationships, and track record in Nigeria before expanding into neighbouring markets.</p>
        <p style="font-size:.875rem;line-height:1.82;color:hsl(45,15%,65%);">And the opportunity is not closing. The $330B structural credit gap across Africa grows with every new fintech that scales, every new smartphone that connects, every new mobile money account that is opened.</p>
      </div>
      <div class="market-stats-grid">
        <div class="market-stat fade-up"><p class="market-stat-value">$9B</p><p class="market-stat-label">Unmet SME credit demand — Nigeria alone</p><p class="market-stat-source">IFC, 2022</p></div>
        <div class="market-stat fade-up" data-delay="1"><p class="market-stat-value">1,000+</p><p class="market-stat-label">Fintech companies operating in Africa — nearly tripled since 2020</p><p class="market-stat-source">European Investment Bank, 2024</p></div>
        <div class="market-stat fade-up" data-delay="2"><p class="market-stat-value">$65B</p><p class="market-stat-label">Projected Africa fintech revenue by 2030 — 13x growth from today</p><p class="market-stat-source">McKinsey &amp; Company</p></div>
        <div class="market-stat fade-up" data-delay="3"><p class="market-stat-value">475M</p><p class="market-stat-label">African mobile internet users by 2025 — expanding addressable market</p><p class="market-stat-source">GSMA, 2024</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section section-border-top-fade" style="background:var(--bg);">
  <div class="container" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:2rem;">
    <div>
      <h2 style="font-size:clamp(1.6rem,3vw,2.4rem);color:var(--fg);line-height:1.2;margin-bottom:.75rem;">Understand how we <span class="italic" style="color:var(--gold);">structure the opportunity</span></h2>
      <p style="font-size:.9rem;color:var(--muted-fg);line-height:1.7;max-width:480px;">Our approach translates this thesis into institutional-grade credit instruments.</p>
    </div>
    <div style="display:flex;gap:1rem;flex-wrap:wrap;">
      <a href="our-approach.html" class="btn-gold">Our Approach</a>
      <a href="index.html#contact" style="display:inline-block;background:transparent;color:var(--muted-fg);padding:.85rem 1.75rem;font-size:.85rem;border-radius:2px;border:1.5px solid var(--border);transition:border-color .25s,color .25s;">Investor Enquiry →</a>
    </div>
  </div>
</section>

${footer}
${sharedJS}
</body>
</html>`;

// ─── Build ZIP ────────────────────────────────────────────────────────────────
console.log("Building ZIP...");
const zip = new JSZip();

zip.file("index.html", indexHtml);
zip.file("what-we-do.html", whatWeDoHtml);
zip.file("our-approach.html", ourApproachHtml);
zip.file("investment-thesis.html", investmentThesisHtml);
zip.file("css/style.css", css);

const images = [
  "pgi-logo.png","toronto.jpg","nairobi.jpg","lagos.jpg",
  "our-approach-image.png","wwd-barriers.png","wwd-services.png","wwd-stats.png",
  "thesis-image1.png","thesis-image2.png","thesis-pgi-fund.png","favicon.ico",
];

for (const img of images) {
  const p = join(PUBLIC, img);
  try {
    const buf = readFileSync(p);
    zip.file(`images/${img}`, buf);
    console.log(`  + images/${img} (${(buf.length/1024).toFixed(0)} KB)`);
  } catch { console.warn(`  SKIP: ${img}`); }
}

const buf = await zip.generateAsync({ type:"nodebuffer", compression:"DEFLATE", compressionOptions:{level:6} });
writeFileSync(OUT, buf);
console.log(`\nDone — ${OUT} (${(buf.length/1024/1024).toFixed(1)} MB)`);
