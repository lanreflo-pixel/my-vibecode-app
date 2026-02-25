import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/pangea/Navigation";
import Footer from "@/components/pangea/Footer";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

const services = [
  {
    number: "01",
    title: "Capital Deployment",
    body: "We channel institutional and impact capital into structured debt facilities — warehouse lines, revolving credit, and term loans — for the fintechs, microfinance institutions, and SME lenders that are expanding formal financial access across West Africa and beyond.",
  },
  {
    number: "02",
    title: "Ecosystem Engagement",
    body: "We work alongside regulators, development finance institutions, and private sector partners to build the operating environment that enables financial inclusion at scale — from policy dialogue to market infrastructure development.",
  },
  {
    number: "03",
    title: "Investor Access",
    body: "Through our investment management platform at PGI Fund, we provide institutional investors — commercial, impact, and concessional — with structured access to Africa's private credit opportunity with institutional-grade reporting, governance, and risk management.",
  },
  {
    number: "04",
    title: "Knowledge & Insight",
    body: "We publish research, data, and analysis on Africa's financial inclusion landscape — helping investors, policymakers, and practitioners make more informed decisions. Our cross-border lens, spanning Nigeria, West Africa, and North America, is central to how we think.",
  },
];

const stats = [
  { value: "26%", label: "Nigerian Adults Remain Formally Unbanked", source: "EFInA / CBN, 2023" },
  { value: "3%", label: "Formal Credit Penetration in Nigeria vs 40% CBN Target", source: "CBN, 2023" },
  { value: "$9B", label: "Unmet Annual SME Credit Demand — Nigeria Alone", source: "IFC, 2022" },
  { value: "600M", label: "Africans Without Reliable Electricity — Served via Fintech-Enabled PAYG", source: "IEA, 2024" },
  { value: "55%", label: "Of the Global Unbanked Population Are Women", source: "World Bank Findex, 2025" },
  { value: "$100B", label: "Annual African Remittances — Cross-Border Fintech Opportunity", source: "World Bank, 2024" },
];

const barriers = [
  {
    number: "01",
    title: "No Credit History",
    body: "80%+ of African SMEs operate informally. No payslip, no tax filings, no audited accounts. Traditional credit scoring excludes them entirely.",
  },
  {
    number: "02",
    title: "Collateral Deficits",
    body: "Unclear land titles, weak movable asset registries, and inconsistent property rights make conventional collateral-backed lending structurally impractical.",
  },
  {
    number: "03",
    title: "Short-Term Bank Capital",
    body: "Nigerian banks are funded by 90-day deposits. SMEs need 12–48 month facilities. The structural mismatch makes business lending unattractive for banks.",
  },
  {
    number: "04",
    title: "DFI Speed & Scale",
    body: "Development finance institutions have the mandate but not the speed or flexibility. Ticket sizes below $20M are frequently uneconomical for large DFIs to originate directly.",
  },
];

const fadeUp = (show: boolean, delay = 0): React.CSSProperties => ({
  opacity: show ? 1 : 0,
  transform: show ? "translateY(0)" : "translateY(24px)",
  transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
});

export default function WhatWeDo() {
  const navigate = useNavigate();
  const [heroRef, heroInView] = useInView(0.05);
  const [servicesRef, servicesInView] = useInView(0.05);
  const [problemRef, problemInView] = useInView(0.05);
  const [statsRef, statsInView] = useInView(0.05);
  const [barriersRef, barriersInView] = useInView(0.05);
  const [quoteRef, quoteInView] = useInView(0.1);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "hsl(var(--hero-bg))", paddingTop: "120px", paddingBottom: "80px" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 20% 50%, hsl(158 55% 28% / 0.4) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, hsl(158 60% 10% / 0.5) 0%, transparent 50%)",
          }}
        />
        {/* Africa SVG background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg
            viewBox="0 0 340 520"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: "absolute",
              right: "3%",
              top: "50%",
              transform: "translateY(-50%)",
              width: "clamp(180px, 22vw, 320px)",
              height: "auto",
              opacity: 0.1,
            }}
          >
            <path
              d="M120 20 C100 18, 80 22, 65 30 C50 38, 40 52, 35 68 C28 88, 25 110, 20 130 C15 152, 10 172, 12 192 C14 212, 22 228, 18 248 C14 268, 8 285, 14 305 C20 324, 34 338, 44 356 C56 376, 64 396, 78 414 C92 432, 108 446, 126 458 C144 470, 162 478, 180 484 C198 490, 216 490, 232 484 C248 478, 260 466, 270 452 C280 438, 286 422, 294 408 C304 390, 316 374, 318 356 C320 338, 312 322, 308 304 C304 286, 304 268, 300 250 C296 232, 286 216, 286 198 C286 180, 294 163, 292 145 C290 127, 278 112, 272 95 C266 78, 265 60, 254 46 C243 32, 225 26, 208 22 C191 18, 170 16, 150 16 C140 16, 130 18, 120 20 Z"
              stroke="hsl(45 30% 95%)"
              strokeWidth="1.2"
              fill="hsl(45 30% 95%)"
              fillOpacity="0.04"
            />
          </svg>
        </div>

        <div
          ref={heroRef}
          className="relative z-10 max-w-7xl mx-auto px-6 md:px-12"
        >
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 mb-10 transition-colors duration-200"
            style={{
              ...fadeUp(heroInView, 0),
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.75rem",
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: "hsl(45 20% 65%)",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 30% 88%)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 20% 65%)"; }}
          >
            <ArrowLeft size={14} />
            Back to Home
          </button>

          <div style={fadeUp(heroInView, 80)} className="flex items-center gap-3 mb-8">
            <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.7)" }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase" as const,
                color: "hsl(var(--gold))",
              }}
            >
              What We Do
            </span>
          </div>

          <div style={fadeUp(heroInView, 160)} className="max-w-3xl mb-6">
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: "clamp(2.6rem, 5.5vw, 5rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.01em",
                color: "hsl(45 30% 96%)",
              }}
            >
              A Platform Built
              <br />
              Around{" "}
              <span className="italic" style={{ color: "hsl(45 55% 88%)" }}>
                One Conviction
              </span>
            </h1>
          </div>

          <div style={{ width: "2.5rem", height: "2px", background: "hsl(var(--gold) / 0.6)", marginBottom: "1.5rem", ...fadeUp(heroInView, 240) }} />

          <p
            style={{
              ...fadeUp(heroInView, 300),
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(0.9rem, 1.4vw, 1.05rem)",
              fontWeight: 300,
              lineHeight: 1.75,
              maxWidth: "560px",
              color: "hsl(45 15% 72%)",
            }}
          >
            Financial inclusion is not a charitable aspiration. It is the most structurally significant
            economic opportunity in the world's fastest-growing continent — and private capital is the
            missing infrastructure that unlocks it.
          </p>
        </div>
      </section>

      {/* Services — 2x2 grid */}
      <section className="py-24 md:py-32 bg-background">
        <div
          ref={servicesRef}
          className="max-w-7xl mx-auto px-6 md:px-12"
        >
          <div style={fadeUp(servicesInView, 0)} className="mb-4">
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.68rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase" as const,
                color: "hsl(var(--green))",
              }}
            >
              Our Services
            </span>
          </div>
          <div style={{ width: "2.5rem", height: "2px", background: "hsl(var(--green))", marginBottom: "1.5rem", ...fadeUp(servicesInView, 60) }} />
          <h2
            style={{
              ...fadeUp(servicesInView, 120),
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
              letterSpacing: "-0.01em",
              lineHeight: 1.1,
              color: "hsl(var(--foreground))",
              marginBottom: "3rem",
            }}
          >
            How We Work
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-border">
            {services.map((s, i) => (
              <div
                key={s.number}
                className="pangea-card p-8 md:p-10 bg-card hover:bg-secondary transition-colors duration-300"
                style={{
                  ...fadeUp(servicesInView, 180 + i * 80),
                  borderRight: i % 2 === 0 ? "1px solid hsl(var(--border))" : "none",
                  borderBottom: i < 2 ? "1px solid hsl(var(--border))" : "none",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "2rem",
                    fontWeight: 300,
                    color: "hsl(var(--green) / 0.15)",
                    lineHeight: 1,
                    marginBottom: "1.25rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.number}
                </p>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 400,
                    fontSize: "1.35rem",
                    color: "hsl(var(--foreground))",
                    marginBottom: "0.85rem",
                    lineHeight: 1.2,
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.85rem",
                    lineHeight: 1.75,
                    color: "hsl(var(--muted-foreground))",
                  }}
                >
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Problem — left: text, right: stats data */}
      <section
        className="py-24 md:py-32"
        style={{ background: "hsl(var(--surface))" }}
      >
        <div
          ref={problemRef}
          className="max-w-7xl mx-auto px-6 md:px-12"
        >
          <div style={fadeUp(problemInView, 0)} className="mb-4">
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.68rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase" as const,
                color: "hsl(var(--green))",
              }}
            >
              The Problem
            </span>
          </div>
          <div style={{ width: "2.5rem", height: "2px", background: "hsl(var(--green))", marginBottom: "2.5rem", ...fadeUp(problemInView, 60) }} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Left — headline + body */}
            <div>
              <h2
                style={{
                  ...fadeUp(problemInView, 120),
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 400,
                  fontSize: "clamp(1.9rem, 3.5vw, 3rem)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.01em",
                  color: "hsl(var(--foreground))",
                  marginBottom: "1.75rem",
                }}
              >
                The Credit Gap Is{" "}
                <span className="italic" style={{ color: "hsl(var(--primary))" }}>Structural.</span>
                <br />
                Not Cyclical.
              </h2>

              <div style={fadeUp(problemInView, 200)} className="space-y-5">
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.88rem",
                    lineHeight: 1.8,
                    color: "hsl(var(--muted-foreground))",
                  }}
                >
                  Africa has made remarkable progress in financial account ownership. Mobile money has
                  connected hundreds of millions of people to the financial system for the first time.
                  But account ownership is not the same as financial access. The real crisis — and the
                  real opportunity — is the credit gap.
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.88rem",
                    lineHeight: 1.8,
                    color: "hsl(var(--muted-foreground))",
                  }}
                >
                  African banks are constrained by short-term deposit bases, rigid collateral requirements,
                  and capital adequacy rules designed for a different kind of economy. They will not solve
                  this problem. Fintechs can reach the underserved, but they need debt capital to lend at
                  scale. Private credit is the missing infrastructure.
                </p>
              </div>
            </div>

            {/* Right — stats data */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 border border-border"
            >
              {stats.map((stat, i) => (
                <div
                  key={stat.value}
                  className="p-6 bg-card group hover:bg-secondary transition-colors duration-300"
                  style={{
                    ...fadeUp(statsInView, i * 80),
                    borderRight: i % 2 === 0 ? "1px solid hsl(var(--border))" : "none",
                    borderBottom: i < stats.length - 2 ? "1px solid hsl(var(--border))" : "none",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "clamp(1.6rem, 2.8vw, 2.25rem)",
                      fontWeight: 400,
                      color: "hsl(var(--primary))",
                      lineHeight: 1,
                      marginBottom: "0.6rem",
                    }}
                  >
                    {stat.value}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.72rem",
                      fontWeight: 500,
                      letterSpacing: "0.04em",
                      color: "hsl(var(--foreground))",
                      lineHeight: 1.5,
                      marginBottom: "0.35rem",
                    }}
                  >
                    {stat.label}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.6rem",
                      color: "hsl(var(--muted-foreground))",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase" as const,
                    }}
                  >
                    {stat.source}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scale of Opportunity — barriers list below the problem */}
      <section
        className="py-24 md:py-32"
        style={{ background: "hsl(var(--hero-bg))" }}
      >
        <div
          ref={barriersRef}
          className="max-w-7xl mx-auto px-6 md:px-12"
        >
          <div style={fadeUp(barriersInView, 0)} className="mb-4">
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.68rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase" as const,
                color: "hsl(var(--gold))",
              }}
            >
              The Data
            </span>
          </div>
          <div style={{ width: "2.5rem", height: "2px", background: "hsl(var(--gold) / 0.6)", marginBottom: "1.5rem", ...fadeUp(barriersInView, 60) }} />
          <h2
            style={{
              ...fadeUp(barriersInView, 120),
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
              color: "hsl(45 30% 95%)",
              marginBottom: "3rem",
            }}
          >
            The Scale of the Opportunity
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: "hsl(45 20% 75% / 0.1)", border: "1px solid hsl(45 20% 75% / 0.12)" }}>
            {barriers.map((b, i) => (
              <div
                key={b.number}
                className="flex gap-5 p-8 group"
                style={{
                  ...fadeUp(barriersInView, 160 + i * 90),
                  background: "hsl(158 50% 13% / 0.5)",
                  transition: "background 0.3s ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.background = "hsl(158 48% 16% / 0.7)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.background = "hsl(158 50% 13% / 0.5)"; }}
              >
                <div
                  className="flex-shrink-0 flex items-center justify-center"
                  style={{
                    width: "2rem",
                    height: "2rem",
                    border: "1px solid hsl(var(--gold) / 0.4)",
                    borderRadius: "0.25rem",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.62rem",
                    fontWeight: 600,
                    color: "hsl(var(--gold))",
                    letterSpacing: "0.05em",
                    flexShrink: 0,
                    marginTop: "3px",
                  }}
                >
                  {b.number}
                </div>
                <div>
                  <h4
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 400,
                      fontSize: "1.05rem",
                      color: "hsl(45 30% 93%)",
                      marginBottom: "0.45rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {b.title}
                  </h4>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.8rem",
                      lineHeight: 1.72,
                      color: "hsl(45 12% 60%)",
                    }}
                  >
                    {b.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-24 md:py-32 bg-background">
        <div
          ref={quoteRef}
          className="max-w-4xl mx-auto px-6 md:px-12 text-center"
          style={fadeUp(quoteInView, 0)}
        >
          <div
            className="py-14 px-8 md:px-16 relative"
            style={{ border: "1px solid hsl(var(--border))" }}
          >
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-6 h-6" style={{ borderTop: "2px solid hsl(var(--green))", borderLeft: "2px solid hsl(var(--green))" }} />
            <div className="absolute top-0 right-0 w-6 h-6" style={{ borderTop: "2px solid hsl(var(--green))", borderRight: "2px solid hsl(var(--green))" }} />
            <div className="absolute bottom-0 left-0 w-6 h-6" style={{ borderBottom: "2px solid hsl(var(--green))", borderLeft: "2px solid hsl(var(--green))" }} />
            <div className="absolute bottom-0 right-0 w-6 h-6" style={{ borderBottom: "2px solid hsl(var(--green))", borderRight: "2px solid hsl(var(--green))" }} />

            <p
              className="pull-quote"
              style={{
                fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                lineHeight: 1.65,
                color: "hsl(var(--foreground))",
                marginBottom: "1.25rem",
              }}
            >
              "Financial inclusion is not the nicest thing to do with private capital in Africa.
              <br />
              It is the{" "}
              <strong
                style={{
                  fontFamily: "'Lora', serif",
                  fontStyle: "normal",
                  fontWeight: 600,
                  color: "hsl(var(--primary))",
                }}
              >
                most commercially rational
              </strong>{" "}
              thing to do."
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.16em",
                textTransform: "uppercase" as const,
                color: "hsl(var(--muted-foreground))",
              }}
            >
              — The Pangea Investment Thesis, 2026
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
