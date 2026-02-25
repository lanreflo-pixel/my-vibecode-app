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

  const fadeUp = (show: boolean) => ({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(28px)",
    transition: "opacity 0.85s ease, transform 0.85s ease",
  });

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "hsl(var(--hero-bg))" }}
      aria-label="Hero"
    >
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 20% 50%, hsl(158 55% 28% / 0.4) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, hsl(158 60% 10% / 0.5) 0%, transparent 50%)",
          zIndex: 0,
        }}
      />

      {/* Africa SVG continent outline */}
      <div
        className="absolute inset-0 flex items-center justify-end pointer-events-none"
        style={{ zIndex: 1 }}
      >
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
            width: "clamp(220px, 28vw, 380px)",
            height: "auto",
            opacity: 0.18,
          }}
        >
          {/* Main continent fill — very subtle */}
          <path
            d="M120 20 C100 18, 80 22, 65 30 C50 38, 40 52, 35 68 C28 88, 25 110, 20 130
               C15 152, 10 172, 12 192 C14 212, 22 228, 18 248 C14 268, 8 285, 14 305
               C20 324, 34 338, 44 356 C56 376, 64 396, 78 414 C92 432, 108 446, 126 458
               C144 470, 162 478, 180 484 C198 490, 216 490, 232 484 C248 478, 260 466, 270 452
               C280 438, 286 422, 294 408 C304 390, 316 374, 318 356 C320 338, 312 322, 308 304
               C304 286, 304 268, 300 250 C296 232, 286 216, 286 198 C286 180, 294 163, 292 145
               C290 127, 278 112, 272 95 C266 78, 265 60, 254 46 C243 32, 225 26, 208 22
               C191 18, 170 16, 150 16 C140 16, 130 18, 120 20 Z"
            fill="hsl(45 30% 95%)"
            opacity="0.06"
          />
          {/* Continent outline */}
          <path
            d="M120 20 C100 18, 80 22, 65 30 C50 38, 40 52, 35 68 C28 88, 25 110, 20 130
               C15 152, 10 172, 12 192 C14 212, 22 228, 18 248 C14 268, 8 285, 14 305
               C20 324, 34 338, 44 356 C56 376, 64 396, 78 414 C92 432, 108 446, 126 458
               C144 470, 162 478, 180 484 C198 490, 216 490, 232 484 C248 478, 260 466, 270 452
               C280 438, 286 422, 294 408 C304 390, 316 374, 318 356 C320 338, 312 322, 308 304
               C304 286, 304 268, 300 250 C296 232, 286 216, 286 198 C286 180, 294 163, 292 145
               C290 127, 278 112, 272 95 C266 78, 265 60, 254 46 C243 32, 225 26, 208 22
               C191 18, 170 16, 150 16 C140 16, 130 18, 120 20 Z"
            stroke="hsl(45 30% 95%)"
            strokeWidth="1.4"
            fill="none"
          />
          {/* Horn of Africa */}
          <path
            d="M290 178 C300 172, 318 168, 326 162 C318 170, 310 180, 298 188"
            stroke="hsl(45 30% 95%)"
            strokeWidth="0.9"
            fill="none"
            opacity="0.7"
          />
          {/* Southern tip */}
          <path
            d="M170 490 C172 502, 176 510, 180 516 C184 510, 188 502, 190 490"
            stroke="hsl(45 30% 95%)"
            strokeWidth="0.9"
            fill="none"
            opacity="0.6"
          />
          {/* Latitude grid lines */}
          <line x1="20" y1="200" x2="310" y2="200" stroke="hsl(45 30% 95%)" strokeWidth="0.3" opacity="0.15" strokeDasharray="4 8" />
          <line x1="30" y1="300" x2="318" y2="300" stroke="hsl(45 30% 95%)" strokeWidth="0.3" opacity="0.15" strokeDasharray="4 8" />
          {/* City pulse dots */}
          <circle cx="155" cy="225" r="2.5" fill="hsl(var(--gold))" opacity="0.8" />
          <circle cx="218" cy="260" r="2" fill="hsl(var(--gold))" opacity="0.65" />
          <circle cx="142" cy="310" r="2" fill="hsl(var(--gold))" opacity="0.55" />
        </svg>
      </div>

      {/* Content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingTop: "96px",
          paddingBottom: "96px",
        }}
      >
        {/* Location label */}
        <div style={fadeUp(visible.label)} className="mb-10">
          <div className="flex items-center gap-3">
            <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.7)" }} />
            <span
              className="label-overline"
              style={{ color: "hsl(var(--gold))", letterSpacing: "0.2em" }}
            >
              Toronto · Nairobi · Lagos
            </span>
          </div>
        </div>

        {/* Headline */}
        <div className="mb-8 max-w-3xl">
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontSize: "clamp(2.6rem, 6vw, 5.5rem)",
              letterSpacing: "-0.01em",
              lineHeight: 1.08,
              color: "hsl(45 30% 96%)",
            }}
          >
            <span
              className="block"
              style={fadeUp(visible.line1)}
            >
              A Platform Built
            </span>
            <span
              className="block italic"
              style={{
                ...fadeUp(visible.line2),
                color: "hsl(45 55% 88%)",
              }}
            >
              Around One Conviction
            </span>
          </h1>
        </div>

        {/* Green rule divider */}
        <div
          style={{
            ...fadeUp(visible.sub),
            width: "2.5rem",
            height: "2px",
            background: "hsl(var(--gold) / 0.6)",
            marginBottom: "1.5rem",
          }}
        />

        {/* Subtitle */}
        <div style={fadeUp(visible.sub)} className="mb-12">
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)",
              fontWeight: 300,
              lineHeight: 1.65,
              maxWidth: "480px",
              color: "hsl(45 20% 75%)",
              letterSpacing: "0.01em",
            }}
          >
            Private credit as infrastructure for Africa's financial inclusion.
          </p>
        </div>

        {/* CTAs */}
        <div
          style={fadeUp(visible.ctas)}
          className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start"
        >
          {/* Primary CTA — solid light */}
          <button
            onClick={() => {
              const el = document.getElementById("thesis");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-7 py-3.5 text-foreground font-medium text-sm tracking-wide hover:bg-white/90 transition-colors duration-300 rounded-sm"
            style={{
              fontFamily: "'Inter', sans-serif",
              background: "hsl(45 30% 96%)",
              letterSpacing: "0.03em",
            }}
          >
            Explore the Thesis
          </button>

          {/* Secondary CTA — ghost outlined */}
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300 rounded-sm flex items-center gap-2.5 group"
            style={{
              fontFamily: "'Inter', sans-serif",
              border: "1.5px solid hsl(45 20% 75% / 0.45)",
              color: "hsl(45 20% 82%)",
              letterSpacing: "0.03em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 30% 90% / 0.75)";
              (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 30% 95%)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 20% 75% / 0.45)";
              (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 20% 82%)";
            }}
          >
            Request Information
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>

      {/* Floating stat card */}
      <div
        style={{
          ...fadeUp(visible.stat),
          position: "absolute",
          bottom: "clamp(3rem, 6vw, 5rem)",
          right: "clamp(1.5rem, 5vw, 4.5rem)",
          zIndex: 10,
        }}
      >
        <div
          style={{
            background: "hsl(158 50% 14% / 0.75)",
            border: "1px solid hsl(45 20% 75% / 0.2)",
            backdropFilter: "blur(12px)",
            padding: "1.25rem 1.5rem",
            minWidth: "190px",
          }}
        >
          <p
            className="label-overline mb-2"
            style={{ color: "hsl(var(--gold) / 0.8)", fontSize: "0.58rem", letterSpacing: "0.18em" }}
          >
            Sub-Saharan Africa
          </p>
          <p
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "2rem",
              fontWeight: 400,
              lineHeight: 1.1,
              color: "hsl(45 30% 96%)",
            }}
          >
            $331B
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.7rem",
              letterSpacing: "0.06em",
              color: "hsl(45 15% 65%)",
              marginTop: "0.35rem",
            }}
          >
            estimated credit gap
          </p>
        </div>
      </div>

      {/* Bottom gradient fade to page background */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: "120px",
          background: "linear-gradient(to bottom, transparent, hsl(var(--hero-bg)) 80%)",
          zIndex: 2,
        }}
      />

      {/* Bottom rule */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, hsl(45 20% 75% / 0.15), hsl(var(--gold) / 0.2), hsl(45 20% 75% / 0.15), transparent)",
          zIndex: 3,
        }}
      />
    </section>
  );
}
