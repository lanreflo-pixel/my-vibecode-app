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

// Slide order: Toronto → Capital That Opens Doors → Nairobi → A Platform Built → Lagos
const SLIDE_LABELS = ["Toronto", "Platform", "Nairobi", "Conviction", "Lagos"];
const TOTAL_SLIDES = 5;

// City slides at indices 0, 2, 4
const cityData: Record<number, {
  image: string;
  overline: string;
  heading: string[];
  italicLine: number;
  body: string;
}> = {
  0: {
    image: "/toronto.jpg",
    overline: "Toronto, Canada",
    heading: ["Where Capital", "Meets", "African Ambition"],
    italicLine: 1,
    body: "From Toronto, we source and structure capital from North America's deepest institutional markets, channelling it into Africa's most promising credit opportunities.",
  },
  2: {
    image: "/accra.jpg",
    overline: "Accra, Ghana",
    heading: ["West Africa's", "Rising", "Capital"],
    italicLine: 2,
    body: "Accra is the beating heart of West Africa's financial transformation — a city of dynamic entrepreneurs, a stable regulatory environment, and an emerging private credit market poised for exponential growth.",
  },
  4: {
    image: "/lagos.jpg",
    overline: "Lagos, Nigeria",
    heading: ["Africa's Largest", "Credit", "Opportunity"],
    italicLine: 1,
    body: "Lagos anchors West Africa's financial future. With over 200 million people, 3% formal credit penetration, and a booming fintech sector, Nigeria represents the continent's most compelling investment thesis.",
  },
};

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

  const city = cityData[slide] ?? null;
  const isAbstract = slide === 1 || slide === 3;

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "hsl(var(--hero-bg))" }}
      aria-label="Hero"
    >
      {/* City photo backgrounds — preloaded but only visible on their slide */}
      {Object.entries(cityData).map(([idx, c]) => (
        <div
          key={idx}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${c.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: slide === Number(idx) && !animating ? 1 : 0,
            transition: "opacity 0.42s ease",
          }}
        />
      ))}

      {/* Dark gradient overlay — always present, stronger on abstract slides */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: city
            ? "linear-gradient(to right, hsl(226 72% 8% / 0.9) 0%, hsl(226 72% 8% / 0.6) 55%, hsl(226 72% 8% / 0.35) 100%)"
            : "radial-gradient(ellipse at 20% 50%, hsl(226 55% 35% / 0.3) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, hsl(226 72% 8% / 0.5) 0%, transparent 50%)",
          transition: "background 0.42s ease",
        }}
      />

      {/* Africa SVG — abstract slides only */}
      {isAbstract && (
        <div className="absolute inset-0 flex items-center justify-end pointer-events-none" style={{ zIndex: 1 }}>
          <AfricaSVG />
        </div>
      )}

      {/* Slide content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full"
        style={{ paddingTop: "120px", paddingBottom: "64px" }}
      >
        {/* ── Slide 0: Toronto ── */}
        {slide === 0 && (
          <div style={slideStyle}>
            <SlideOverline text="Toronto, Canada" />
            <SlideHeading lines={cityData[0].heading} italicLine={cityData[0].italicLine} />
            <SlideRule />
            <SlideBody text={cityData[0].body} />
            <SlideButtons primary="Our Platform" secondary="PGI Fund" />
          </div>
        )}

        {/* ── Slide 1: Capital That Opens Doors ── */}
        {slide === 1 && (
          <div style={slideStyle}>
            <SlideOverline text="Africa Financial Inclusion Platform" />
            <SlideHeading
              lines={["Capital That", "Opens Doors", "Across Africa"]}
              italicLine={1}
              italicColor="hsl(var(--gold))"
            />
            <SlideRule />
            <SlideBody text="Pangea is an Africa-focused financial inclusion platform deploying structured private capital into the institutions, fintechs, and entrepreneurs that are building the formal financial system from the ground up." />
            <SlideButtons primary="Our Platform" secondary="PGI Fund" />
          </div>
        )}

        {/* ── Slide 2: Nairobi ── */}
        {slide === 2 && (
          <div style={slideStyle}>
            <SlideOverline text="Nairobi, Kenya" />
            <SlideHeading lines={cityData[2].heading} italicLine={cityData[2].italicLine} />
            <SlideRule />
            <SlideBody text={cityData[2].body} />
            <SlideButtons primary="Our Platform" secondary="PGI Fund" />
          </div>
        )}

        {/* ── Slide 3: A Platform Built Around One Conviction ── */}
        {slide === 3 && (
          <div style={slideStyle}>
            <SlideOverline text="Toronto · Nairobi · Lagos" />
            <SlideHeading
              lines={["A Platform Built", "Around One Conviction"]}
              italicLine={1}
              italicColor="hsl(45 55% 88%)"
            />
            <SlideRule />
            <SlideBody text="Private credit as infrastructure for Africa's financial inclusion." />
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <button
                onClick={() => document.getElementById("thesis")?.scrollIntoView({ behavior: "smooth" })}
                className="px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 rounded-sm"
                style={{ fontFamily: "'Inter', sans-serif", background: "hsl(45 30% 96%)", color: "hsl(210 20% 12%)", letterSpacing: "0.03em" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(0 0% 100%)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(45 30% 96%)"; }}
              >
                Explore the Thesis
              </button>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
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

        {/* ── Slide 4: Lagos ── */}
        {slide === 4 && (
          <div style={slideStyle}>
            <SlideOverline text="Lagos, Nigeria" />
            <SlideHeading lines={cityData[4].heading} italicLine={cityData[4].italicLine} />
            <SlideRule />
            <SlideBody text={cityData[4].body} />
            <SlideButtons primary="Our Platform" secondary="PGI Fund" />
          </div>
        )}

        {/* ── Carousel controls ── */}
        <div className="flex items-center gap-6 mt-12">
          {/* Prev / Next arrows — pill style */}
          <div className="flex items-center gap-1">
            <button
              onClick={goPrev}
              className="group flex items-center justify-center transition-all duration-200"
              style={{
                width: "2.75rem",
                height: "2.75rem",
                borderRadius: "4px",
                border: "1px solid hsl(45 20% 75% / 0.2)",
                background: "hsl(226 72% 16% / 0.5)",
                backdropFilter: "blur(8px)",
                color: "hsl(45 20% 65%)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "hsl(226 72% 22% / 0.7)";
                el.style.borderColor = "hsl(var(--gold) / 0.4)";
                el.style.color = "hsl(var(--gold))";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "hsl(226 72% 16% / 0.5)";
                el.style.borderColor = "hsl(45 20% 75% / 0.2)";
                el.style.color = "hsl(45 20% 65%)";
              }}
              aria-label="Previous slide"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={goNext}
              className="group flex items-center justify-center transition-all duration-200"
              style={{
                width: "2.75rem",
                height: "2.75rem",
                borderRadius: "4px",
                border: "1px solid hsl(45 20% 75% / 0.2)",
                background: "hsl(226 72% 16% / 0.5)",
                backdropFilter: "blur(8px)",
                color: "hsl(45 20% 65%)",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "hsl(226 72% 22% / 0.7)";
                el.style.borderColor = "hsl(var(--gold) / 0.4)";
                el.style.color = "hsl(var(--gold))";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = "hsl(226 72% 16% / 0.5)";
                el.style.borderColor = "hsl(45 20% 75% / 0.2)";
                el.style.color = "hsl(45 20% 65%)";
              }}
              aria-label="Next slide"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Slide tabs — labelled tick marks */}
          <div className="flex items-center gap-0">
            {SLIDE_LABELS.map((label, i) => {
              const active = slide === i;
              return (
                <button
                  key={i}
                  onClick={() => goTo(i, i > slide ? "next" : "prev")}
                  className="group relative flex flex-col items-center gap-1.5 transition-all duration-300"
                  style={{
                    padding: "0 0.75rem",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                  aria-label={`Go to slide: ${label}`}
                >
                  {/* Track line */}
                  <div
                    style={{
                      width: "100%",
                      height: "2px",
                      borderRadius: "1px",
                      background: active
                        ? "hsl(var(--gold))"
                        : "hsl(45 20% 75% / 0.22)",
                      transition: "background 0.3s ease, transform 0.3s ease",
                      transform: active ? "scaleY(1.5)" : "scaleY(1)",
                      transformOrigin: "bottom",
                      minWidth: "2.5rem",
                    }}
                  />
                  {/* Label */}
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.6rem",
                      letterSpacing: "0.12em",
                      fontWeight: active ? 600 : 400,
                      color: active ? "hsl(var(--gold))" : "hsl(45 15% 48%)",
                      textTransform: "uppercase",
                      transition: "color 0.3s ease, font-weight 0.3s ease",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Counter */}
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.68rem",
              color: "hsl(45 15% 45%)",
              letterSpacing: "0.06em",
              marginLeft: "auto",
            }}
          >
            <span style={{ color: "hsl(45 30% 72%)", fontWeight: 500 }}>{String(slide + 1).padStart(2, "0")}</span>
            <span style={{ margin: "0 4px" }}>/</span>
            {String(TOTAL_SLIDES).padStart(2, "0")}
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

// ─── Shared sub-components ────────────────────────────────────────────────

function SlideOverline({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.7)" }} />
      <span
        className="label-overline"
        style={{ color: "hsl(var(--gold))", letterSpacing: "0.2em", fontSize: "0.65rem" }}
      >
        {text}
      </span>
    </div>
  );
}

function SlideHeading({
  lines,
  italicLine,
  italicColor = "hsl(var(--gold))",
}: {
  lines: string[];
  italicLine: number;
  italicColor?: string;
}) {
  return (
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
        {lines.map((line, i) => (
          <span
            key={i}
            className="block"
            style={i === italicLine ? { fontStyle: "italic", color: italicColor } : {}}
          >
            {line}
          </span>
        ))}
      </h1>
    </div>
  );
}

function SlideRule() {
  return (
    <div style={{ width: "2.5rem", height: "2px", background: "hsl(var(--gold) / 0.6)", marginBottom: "1.5rem" }} />
  );
}

function SlideBody({ text }: { text: string }) {
  return (
    <div className="mb-10">
      <p style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "clamp(0.88rem, 1.3vw, 1rem)",
        fontWeight: 300,
        lineHeight: 1.72,
        maxWidth: "520px",
        color: "hsl(45 15% 78%)",
        letterSpacing: "0.005em",
      }}>
        {text}
      </p>
    </div>
  );
}

function SlideButtons({ primary, secondary }: { primary: string; secondary: string }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start">
      <button
        onClick={() => document.getElementById("thesis")?.scrollIntoView({ behavior: "smooth" })}
        className="px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 rounded-sm"
        style={{ fontFamily: "'Inter', sans-serif", background: "hsl(var(--gold))", color: "hsl(45 20% 12%)", letterSpacing: "0.04em" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--gold-light))"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--gold))"; }}
      >
        {primary}
      </button>
      <button
        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        className="px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 rounded-sm flex items-center gap-2 group"
        style={{ fontFamily: "'Inter', sans-serif", border: "1.5px solid hsl(45 20% 75% / 0.4)", color: "hsl(45 20% 82%)", letterSpacing: "0.04em" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 30% 90% / 0.7)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 30% 95%)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(45 20% 75% / 0.4)"; (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 20% 82%)"; }}
      >
        {secondary}
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
      </button>
    </div>
  );
}
