import { useState, useEffect } from "react";

const stats = [
  { value: "$330B+", label: "Unmet Credit Demand Across Africa" },
  { value: "3%", label: "Formal Credit Penetration in Nigeria" },
  { value: "1,000+", label: "African Fintechs in Operation — and Growing" },
  { value: "0.3%", label: "Of Global Private Credit Deployed in Africa" },
];

export default function Hero() {
  const [visible, setVisible] = useState({
    label: false,
    line1: false,
    line2: false,
    line3: false,
    sub: false,
    ctas: false,
    stats: false,
  });

  useEffect(() => {
    const timers = [
      setTimeout(() => setVisible((v) => ({ ...v, label: true })), 200),
      setTimeout(() => setVisible((v) => ({ ...v, line1: true })), 450),
      setTimeout(() => setVisible((v) => ({ ...v, line2: true })), 650),
      setTimeout(() => setVisible((v) => ({ ...v, line3: true })), 850),
      setTimeout(() => setVisible((v) => ({ ...v, sub: true })), 1050),
      setTimeout(() => setVisible((v) => ({ ...v, ctas: true })), 1250),
      setTimeout(() => setVisible((v) => ({ ...v, stats: true })), 1500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const fadeUp = (show: boolean, delay = 0) => ({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(24px)",
    transition: `opacity 0.8s ease ${delay}ms, transform 0.8s ease ${delay}ms`,
  });

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "hsl(var(--hero-bg))" }}
      aria-label="Hero"
    >
      {/* Background radial glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, hsl(158 55% 28% / 0.4) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, hsl(158 60% 10% / 0.5) 0%, transparent 50%)",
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
            right: "3%",
            top: "45%",
            transform: "translateY(-50%)",
            width: "clamp(200px, 26vw, 360px)",
            height: "auto",
            opacity: 0.18,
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
            fill="hsl(45 30% 95%)"
            opacity="0.06"
          />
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
          <path
            d="M290 178 C300 172, 318 168, 326 162 C318 170, 310 180, 298 188"
            stroke="hsl(45 30% 95%)"
            strokeWidth="0.9"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M170 490 C172 502, 176 510, 180 516 C184 510, 188 502, 190 490"
            stroke="hsl(45 30% 95%)"
            strokeWidth="0.9"
            fill="none"
            opacity="0.6"
          />
          <line x1="20" y1="200" x2="310" y2="200" stroke="hsl(45 30% 95%)" strokeWidth="0.3" opacity="0.15" strokeDasharray="4 8" />
          <line x1="30" y1="300" x2="318" y2="300" stroke="hsl(45 30% 95%)" strokeWidth="0.3" opacity="0.15" strokeDasharray="4 8" />
          <circle cx="155" cy="225" r="2.5" fill="hsl(var(--gold))" opacity="0.8" />
          <circle cx="218" cy="260" r="2" fill="hsl(var(--gold))" opacity="0.65" />
          <circle cx="142" cy="310" r="2" fill="hsl(var(--gold))" opacity="0.55" />
        </svg>
      </div>

      {/* Main content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full"
        style={{ paddingTop: "120px", paddingBottom: "72px" }}
      >
        {/* Tagline */}
        <div style={fadeUp(visible.label)} className="flex items-center gap-3 mb-10">
          <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.7)" }} />
          <span
            className="label-overline"
            style={{ color: "hsl(var(--gold))", letterSpacing: "0.2em", fontSize: "0.65rem" }}
          >
            Africa Financial Inclusion Platform
          </span>
        </div>

        {/* Headline */}
        <div className="mb-8 max-w-2xl">
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
              letterSpacing: "-0.01em",
              lineHeight: 1.08,
              color: "hsl(45 30% 96%)",
            }}
          >
            <span className="block" style={fadeUp(visible.line1)}>Capital That</span>
            <span
              className="block italic"
              style={{ ...fadeUp(visible.line2), color: "hsl(var(--gold))" }}
            >
              Opens Doors
            </span>
            <span className="block" style={fadeUp(visible.line3)}>Across Africa</span>
          </h1>
        </div>

        {/* Subtitle */}
        <div style={fadeUp(visible.sub)} className="mb-10">
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(0.88rem, 1.3vw, 1rem)",
              fontWeight: 300,
              lineHeight: 1.72,
              maxWidth: "500px",
              color: "hsl(45 15% 72%)",
              letterSpacing: "0.005em",
            }}
          >
            Pangea is an Africa-focused financial inclusion platform deploying structured private capital
            into the institutions, fintechs, and entrepreneurs that are building the formal financial system
            from the ground up.
          </p>
        </div>

        {/* CTAs */}
        <div
          style={fadeUp(visible.ctas)}
          className="flex flex-col sm:flex-row gap-4 sm:gap-4 items-start"
        >
          <button
            onClick={() => {
              const el = document.getElementById("thesis");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 rounded-sm"
            style={{
              fontFamily: "'Inter', sans-serif",
              background: "hsl(var(--gold))",
              color: "hsl(45 20% 12%)",
              letterSpacing: "0.04em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--gold-light))";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--gold))";
            }}
          >
            Our Platform
          </button>

          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 rounded-sm flex items-center gap-2 group"
            style={{
              fontFamily: "'Inter', sans-serif",
              border: "1.5px solid hsl(45 20% 75% / 0.4)",
              color: "hsl(45 20% 82%)",
              letterSpacing: "0.04em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 30% 90% / 0.7)";
              (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 30% 95%)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 20% 75% / 0.4)";
              (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 20% 82%)";
            }}
          >
            PGI Fund
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className="relative z-10"
        style={{
          borderTop: "1px solid hsl(45 20% 75% / 0.15)",
          background: "hsl(158 50% 13% / 0.7)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          className="max-w-7xl mx-auto px-6 md:px-12"
          style={fadeUp(visible.stats)}
        >
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.value}
                className="py-7 pr-8"
                style={{
                  borderRight: i < stats.length - 1 ? "1px solid hsl(45 20% 75% / 0.12)" : "none",
                  paddingLeft: i === 0 ? "0" : "2rem",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                    fontWeight: 400,
                    color: "hsl(45 30% 95%)",
                    lineHeight: 1.1,
                    marginBottom: "0.35rem",
                  }}
                >
                  {stat.value}
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.68rem",
                    fontWeight: 400,
                    color: "hsl(45 12% 58%)",
                    lineHeight: 1.5,
                    letterSpacing: "0.01em",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
