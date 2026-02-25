import { useState, useEffect } from "react";

export default function Hero() {
  const [visible, setVisible] = useState({
    label: false,
    line1: false,
    line2: false,
    sub: false,
    ctas: false,
    stat: false,
  });

  useEffect(() => {
    const timers = [
      setTimeout(() => setVisible((v) => ({ ...v, label: true })), 200),
      setTimeout(() => setVisible((v) => ({ ...v, line1: true })), 500),
      setTimeout(() => setVisible((v) => ({ ...v, line2: true })), 750),
      setTimeout(() => setVisible((v) => ({ ...v, sub: true })), 1050),
      setTimeout(() => setVisible((v) => ({ ...v, ctas: true })), 1300),
      setTimeout(() => setVisible((v) => ({ ...v, stat: true })), 1600),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const fadeUp = (show: boolean, delay = 0) => ({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.85s ease ${delay}ms, transform 0.85s ease ${delay}ms`,
  });

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-background"
      aria-label="Hero"
    >
      {/* Africa SVG silhouette background */}
      <div
        className="absolute inset-0 flex items-center justify-end pointer-events-none"
        style={{ zIndex: 0 }}
      >
        {/* Radial glow behind continent */}
        <div
          className="absolute"
          style={{
            right: "8%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "520px",
            height: "620px",
            background:
              "radial-gradient(ellipse at 60% 50%, hsl(var(--gold) / 0.07) 0%, transparent 70%)",
          }}
        />
        {/* Africa continent outline — simplified SVG path */}
        <svg
          viewBox="0 0 340 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="animate-map-pulse"
          style={{
            position: "absolute",
            right: "5%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "clamp(240px, 30vw, 400px)",
            height: "auto",
            opacity: 0.28,
          }}
        >
          <path
            d="M120 20 C100 18, 80 22, 65 30 C50 38, 40 52, 35 68 C28 88, 25 110, 20 130
               C15 152, 10 172, 12 192 C14 212, 22 228, 18 248 C14 268, 8 285, 14 305
               C20 324, 34 338, 44 356 C56 376, 64 396, 78 414 C92 432, 108 446, 126 458
               C144 470, 162 478, 180 484 C198 490, 216 490, 232 484 C248 478, 260 466, 270 452
               C280 438, 286 422, 294 408 C304 390, 316 374, 318 356 C320 338, 312 322, 308 304
               C304 286, 304 268, 300 250 C296 232, 286 216, 286 198 C286 180, 294 163, 292 145
               C290 127, 278 112, 272 95 C266 78, 265 60, 254 46 C243 32, 225 26, 208 22
               C191 18, 170 16, 150 16 C140 16, 130 18, 120 20 Z"
            stroke="hsl(var(--gold))"
            strokeWidth="1.2"
            fill="none"
          />
          {/* Horn of Africa detail */}
          <path
            d="M290 178 C300 172, 318 168, 326 162 C318 170, 310 180, 298 188"
            stroke="hsl(var(--gold))"
            strokeWidth="0.8"
            fill="none"
            opacity="0.6"
          />
          {/* Southern tip detail */}
          <path
            d="M170 490 C172 502, 176 510, 180 516 C184 510, 188 502, 190 490"
            stroke="hsl(var(--gold))"
            strokeWidth="0.8"
            fill="none"
            opacity="0.5"
          />
          {/* Latitude grid lines subtle */}
          <line x1="20" y1="200" x2="310" y2="200" stroke="hsl(var(--gold))" strokeWidth="0.3" opacity="0.2" strokeDasharray="4 8" />
          <line x1="30" y1="300" x2="318" y2="300" stroke="hsl(var(--gold))" strokeWidth="0.3" opacity="0.2" strokeDasharray="4 8" />
          {/* Pulse dots at key financial cities */}
          <circle cx="155" cy="225" r="2.5" fill="hsl(var(--gold))" opacity="0.7" />
          <circle cx="218" cy="260" r="2" fill="hsl(var(--gold))" opacity="0.6" />
          <circle cx="142" cy="310" r="2" fill="hsl(var(--gold))" opacity="0.5" />
        </svg>
      </div>

      {/* Content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-32 pb-24"
        style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}
      >
        {/* Top label — logo + tagline */}
        <div style={fadeUp(visible.label)} className="mb-12 flex items-center gap-5">
          <img
            src="/pgi-logo.png"
            alt="PGI — Pangea Global Investments"
            style={{
              width: "144px",
              height: "144px",
              objectFit: "contain",
              filter: "drop-shadow(0 0 12px hsl(var(--gold) / 0.25))",
            }}
          />
          <div>
            <p
              className="text-foreground tracking-widest"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 500 }}
            >
              Pangea Global Investments
            </p>
            <p className="label-mono mt-1" style={{ fontSize: "0.6rem", letterSpacing: "0.18em" }}>
              Toronto · Nairobi · Lagos
            </p>
          </div>
        </div>

        {/* Headline */}
        <div className="mb-8">
          <h1
            className="leading-none"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 300,
              fontSize: "clamp(3rem, 8vw, 8rem)",
              letterSpacing: "-0.01em",
              lineHeight: 0.95,
            }}
          >
            <span
              className="block text-foreground"
              style={fadeUp(visible.line1)}
            >
              A Platform Built
            </span>
            <span
              className="block text-gold-shimmer italic"
              style={{
                ...fadeUp(visible.line2),
                fontWeight: 400,
              }}
            >
              Around One Conviction
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div style={fadeUp(visible.sub)} className="mb-12">
          <p
            className="text-muted-foreground"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "clamp(0.7rem, 1.2vw, 0.85rem)",
              letterSpacing: "0.08em",
              maxWidth: "520px",
            }}
          >
            Private credit as infrastructure for Africa's financial inclusion.
          </p>
        </div>

        {/* CTAs */}
        <div
          style={fadeUp(visible.ctas)}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start"
        >
          <button
            onClick={() => {
              const el = document.getElementById("thesis");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3 border border-primary text-primary text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Explore the Thesis
          </button>
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-xs tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 flex items-center gap-2 group"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            Request Information
            <span
              className="inline-block transition-transform duration-300"
              style={{ transform: "translateX(0)" }}
            >
              →
            </span>
          </button>
        </div>
      </div>

      {/* Floating stat block — bottom right */}
      <div
        style={{
          ...fadeUp(visible.stat),
          position: "absolute",
          bottom: "5rem",
          right: "clamp(1.5rem, 5vw, 4rem)",
          zIndex: 10,
        }}
      >
        <div
          className="border border-border bg-background/60 backdrop-blur-sm px-6 py-4"
          style={{ minWidth: "200px" }}
        >
          <p
            className="label-mono mb-1"
            style={{ fontSize: "0.58rem", letterSpacing: "0.18em" }}
          >
            Sub-Saharan Africa
          </p>
          <p
            className="text-foreground"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.8rem",
              fontWeight: 300,
              lineHeight: 1.1,
            }}
          >
            $331B
          </p>
          <p
            className="text-muted-foreground mt-1"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.1em" }}
          >
            estimated credit gap
          </p>
        </div>
      </div>

      {/* Bottom horizontal rule */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, hsl(var(--border)), hsl(var(--gold) / 0.3), hsl(var(--border)), transparent)",
        }}
      />
    </section>
  );
}
