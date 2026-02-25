import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const stats = [
  { value: "$330B+", label: "Unmet Credit Demand Across Africa" },
  { value: "3%", label: "Formal Credit Penetration in Nigeria" },
  { value: "1,000+", label: "African Fintechs in Operation — and Growing" },
  { value: "0.3%", label: "Of Global Private Credit Deployed in Africa" },
];

const AfricaSVG = ({ opacity = 0.18 }: { opacity?: number }) => (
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
      opacity,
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
    <path d="M290 178 C300 172, 318 168, 326 162 C318 170, 310 180, 298 188" stroke="hsl(45 30% 95%)" strokeWidth="0.9" fill="none" opacity="0.7" />
    <path d="M170 490 C172 502, 176 510, 180 516 C184 510, 188 502, 190 490" stroke="hsl(45 30% 95%)" strokeWidth="0.9" fill="none" opacity="0.6" />
    <line x1="20" y1="200" x2="310" y2="200" stroke="hsl(45 30% 95%)" strokeWidth="0.3" opacity="0.15" strokeDasharray="4 8" />
    <line x1="30" y1="300" x2="318" y2="300" stroke="hsl(45 30% 95%)" strokeWidth="0.3" opacity="0.15" strokeDasharray="4 8" />
    <circle cx="155" cy="225" r="2.5" fill="hsl(var(--gold))" opacity="0.8" />
    <circle cx="218" cy="260" r="2" fill="hsl(var(--gold))" opacity="0.65" />
    <circle cx="142" cy="310" r="2" fill="hsl(var(--gold))" opacity="0.55" />
  </svg>
);

const TOTAL_SLIDES = 5;

const citySlides = [
  {
    city: "Toronto",
    image: "/toronto.jpg",
    overline: "Toronto, Canada",
    heading: ["Where Capital", "Meets", "African Ambition"],
    italicLine: 1,
    body: "From Toronto, we source and structure capital from North America's deepest institutional markets, channelling it into Africa's most promising credit opportunities.",
    cta1: "Our Platform",
    cta2: "PGI Fund",
  },
  {
    city: "Nairobi",
    image: "/nairobi.jpg",
    overline: "Nairobi, Kenya",
    heading: ["East Africa's", "Financial", "Frontier"],
    italicLine: 2,
    body: "Nairobi is the gateway to East Africa's rapidly growing digital finance ecosystem — home to world-leading fintechs, a mobile-first population, and an emerging private credit market.",
    cta1: "Our Platform",
    cta2: "PGI Fund",
  },
  {
    city: "Lagos",
    image: "/lagos.jpg",
    overline: "Lagos, Nigeria",
    heading: ["Africa's Largest", "Credit", "Opportunity"],
    italicLine: 1,
    body: "Lagos anchors West Africa's financial future. With over 200 million people, 3% formal credit penetration, and a booming fintech sector, Nigeria represents the continent's most compelling investment thesis.",
    cta1: "Our Platform",
    cta2: "PGI Fund",
  },
];

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStatsVisible(true), 800);
    return () => clearTimeout(t);
  }, []);

  const goTo = useCallback((next: number, dir: "next" | "prev") => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setSlide(next);
      setAnimating(false);
    }, 420);
  }, [animating]);

  const goNext = useCallback(() => goTo((slide + 1) % TOTAL_SLIDES, "next"), [slide, goTo]);
  const goPrev = useCallback(() => goTo((slide - 1 + TOTAL_SLIDES) % TOTAL_SLIDES, "prev"), [slide, goTo]);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const id = setInterval(goNext, 6000);
    return () => clearInterval(id);
  }, [goNext]);

  const slideStyle: React.CSSProperties = {
    opacity: animating ? 0 : 1,
    transform: animating
      ? `translateY(${direction === "next" ? "16px" : "-16px"})`
      : "translateY(0)",
    transition: "opacity 0.42s ease, transform 0.42s ease",
  };

  // City slides are indices 2, 3, 4
  const citySlide = slide >= 2 ? citySlides[slide - 2] : null;

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "hsl(var(--hero-bg))" }}
      aria-label="Hero"
    >
      {/* City photo background (slides 2–4) */}
      {citySlide && (
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${citySlide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: animating ? 0 : 1,
            transition: "opacity 0.42s ease",
          }}
        />
      )}

      {/* Dark overlay for city slides */}
      {citySlide && (
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "linear-gradient(to right, hsl(226 72% 8% / 0.88) 0%, hsl(226 72% 8% / 0.65) 50%, hsl(226 72% 8% / 0.4) 100%)",
          }}
        />
      )}

      {/* Background radial glows (non-city slides) */}
      {!citySlide && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, hsl(226 55% 35% / 0.3) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, hsl(226 72% 8% / 0.5) 0%, transparent 50%)",
            zIndex: 0,
          }}
        />
      )}

      {/* Africa SVG (non-city slides only) */}
      {!citySlide && (
        <div className="absolute inset-0 flex items-center justify-end pointer-events-none" style={{ zIndex: 1 }}>
          <AfricaSVG />
        </div>
      )}

      {/* Slide content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full"
        style={{ paddingTop: "120px", paddingBottom: "72px" }}
      >
        {/* Slide 1 — Capital That Opens Doors */}
        {slide === 0 && (
          <div style={slideStyle}>
            <div className="flex items-center gap-3 mb-10">
              <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.7)" }} />
              <span className="label-overline" style={{ color: "hsl(var(--gold))", letterSpacing: "0.2em", fontSize: "0.65rem" }}>
                Africa Financial Inclusion Platform
              </span>
            </div>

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
                <span className="block">Capital That</span>
                <span className="block italic" style={{ color: "hsl(var(--gold))" }}>Opens Doors</span>
                <span className="block">Across Africa</span>
              </h1>
            </div>

            <div className="mb-10">
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(0.88rem, 1.3vw, 1rem)",
                fontWeight: 300,
                lineHeight: 1.72,
                maxWidth: "500px",
                color: "hsl(45 15% 72%)",
                letterSpacing: "0.005em",
              }}>
                Pangea is an Africa-focused financial inclusion platform deploying structured private capital
                into the institutions, fintechs, and entrepreneurs that are building the formal financial system
                from the ground up.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <button
                onClick={() => { document.getElementById("thesis")?.scrollIntoView({ behavior: "smooth" }); }}
                className="px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 rounded-sm"
                style={{ fontFamily: "'Inter', sans-serif", background: "hsl(var(--gold))", color: "hsl(45 20% 12%)", letterSpacing: "0.04em" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--gold-light))"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--gold))"; }}
              >
                Our Platform
              </button>
              <button
                onClick={() => { document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                className="px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 rounded-sm flex items-center gap-2 group"
                style={{ fontFamily: "'Inter', sans-serif", border: "1.5px solid hsl(45 20% 75% / 0.4)", color: "hsl(45 20% 82%)", letterSpacing: "0.04em" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 30% 90% / 0.7)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 30% 95%)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 20% 75% / 0.4)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 20% 82%)"; }}
              >
                PGI Fund
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        )}

        {/* Slide 2 — A Platform Built Around One Conviction */}
        {slide === 1 && (
          <div style={slideStyle}>
            <div className="flex items-center gap-3 mb-10">
              <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.7)" }} />
              <span className="label-overline" style={{ color: "hsl(var(--gold))", letterSpacing: "0.2em", fontSize: "0.65rem" }}>
                Toronto · Nairobi · Lagos
              </span>
            </div>

            <div className="mb-8 max-w-3xl">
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
                <span className="block">A Platform Built</span>
                <span className="block italic" style={{ color: "hsl(45 55% 88%)" }}>Around One Conviction</span>
              </h1>
            </div>

            <div
              style={{ width: "2.5rem", height: "2px", background: "hsl(var(--gold) / 0.6)", marginBottom: "1.5rem" }}
            />

            <div className="mb-10">
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(0.88rem, 1.3vw, 1rem)",
                fontWeight: 300,
                lineHeight: 1.72,
                maxWidth: "480px",
                color: "hsl(45 15% 72%)",
                letterSpacing: "0.005em",
              }}>
                Private credit as infrastructure for Africa's financial inclusion.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <button
                onClick={() => { document.getElementById("thesis")?.scrollIntoView({ behavior: "smooth" }); }}
                className="px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 rounded-sm"
                style={{ fontFamily: "'Inter', sans-serif", background: "hsl(45 30% 96%)", color: "hsl(210 20% 12%)", letterSpacing: "0.03em" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(0 0% 100%)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(45 30% 96%)"; }}
              >
                Explore the Thesis
              </button>
              <button
                onClick={() => { document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                className="px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 rounded-sm flex items-center gap-2 group"
                style={{ fontFamily: "'Inter', sans-serif", border: "1.5px solid hsl(45 20% 75% / 0.45)", color: "hsl(45 20% 82%)", letterSpacing: "0.03em" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 30% 90% / 0.75)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 30% 95%)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 20% 75% / 0.45)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 20% 82%)"; }}
              >
                Request Information
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        )}

        {/* City slides (Toronto, Nairobi, Lagos) — slides 2, 3, 4 */}
        {citySlide && (
          <div style={slideStyle}>
            <div className="flex items-center gap-3 mb-10">
              <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.7)" }} />
              <span className="label-overline" style={{ color: "hsl(var(--gold))", letterSpacing: "0.2em", fontSize: "0.65rem" }}>
                {citySlide.overline}
              </span>
            </div>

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
                {citySlide.heading.map((line, i) => (
                  <span
                    key={i}
                    className="block"
                    style={i === citySlide.italicLine ? { fontStyle: "italic", color: "hsl(var(--gold))" } : {}}
                  >
                    {line}
                  </span>
                ))}
              </h1>
            </div>

            <div style={{ width: "2.5rem", height: "2px", background: "hsl(var(--gold) / 0.6)", marginBottom: "1.5rem" }} />

            <div className="mb-10">
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(0.88rem, 1.3vw, 1rem)",
                fontWeight: 300,
                lineHeight: 1.72,
                maxWidth: "520px",
                color: "hsl(45 15% 80%)",
                letterSpacing: "0.005em",
              }}>
                {citySlide.body}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <button
                onClick={() => { document.getElementById("thesis")?.scrollIntoView({ behavior: "smooth" }); }}
                className="px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 rounded-sm"
                style={{ fontFamily: "'Inter', sans-serif", background: "hsl(var(--gold))", color: "hsl(45 20% 12%)", letterSpacing: "0.04em" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--gold-light))"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--gold))"; }}
              >
                {citySlide.cta1}
              </button>
              <button
                onClick={() => { document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                className="px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 rounded-sm flex items-center gap-2 group"
                style={{ fontFamily: "'Inter', sans-serif", border: "1.5px solid hsl(45 20% 75% / 0.4)", color: "hsl(45 20% 82%)", letterSpacing: "0.04em" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 30% 90% / 0.7)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 30% 95%)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 20% 75% / 0.4)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 20% 82%)"; }}
              >
                {citySlide.cta2}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        )}

        {/* Carousel controls */}
        <div className="flex items-center gap-5 mt-12">
          {/* Dots */}
          <div className="flex items-center gap-2">
            {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > slide ? "next" : "prev")}
                style={{
                  width: slide === i ? "1.75rem" : "0.5rem",
                  height: "0.5rem",
                  borderRadius: "999px",
                  background: slide === i ? "hsl(var(--gold))" : "hsl(45 20% 75% / 0.35)",
                  transition: "all 0.35s ease",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrow buttons */}
          <div className="flex items-center gap-2 ml-2">
            <button
              onClick={goPrev}
              className="flex items-center justify-center transition-colors duration-200"
              style={{
                width: "2.2rem",
                height: "2.2rem",
                border: "1px solid hsl(45 20% 75% / 0.25)",
                borderRadius: "50%",
                color: "hsl(45 20% 70%)",
                background: "transparent",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 30% 85% / 0.5)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 30% 92%)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 20% 75% / 0.25)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 20% 70%)"; }}
              aria-label="Previous slide"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={goNext}
              className="flex items-center justify-center transition-colors duration-200"
              style={{
                width: "2.2rem",
                height: "2.2rem",
                border: "1px solid hsl(45 20% 75% / 0.25)",
                borderRadius: "50%",
                color: "hsl(45 20% 70%)",
                background: "transparent",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 30% 85% / 0.5)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 30% 92%)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 20% 75% / 0.25)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 20% 70%)"; }}
              aria-label="Next slide"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className="relative z-10"
        style={{
          borderTop: "1px solid hsl(45 20% 75% / 0.15)",
          background: "hsl(226 72% 11% / 0.7)",
          backdropFilter: "blur(8px)",
          opacity: statsVisible ? 1 : 0,
          transform: statsVisible ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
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
                <p style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                  fontWeight: 400,
                  color: "hsl(45 30% 95%)",
                  lineHeight: 1.1,
                  marginBottom: "0.35rem",
                }}>
                  {stat.value}
                </p>
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.68rem",
                  fontWeight: 400,
                  color: "hsl(45 12% 58%)",
                  lineHeight: 1.5,
                  letterSpacing: "0.01em",
                }}>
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
