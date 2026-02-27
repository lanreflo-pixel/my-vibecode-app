import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/pangea/Navigation";
import Footer from "@/components/pangea/Footer";

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const investmentVerticals = [
  {
    num: "01",
    tag: "CORE",
    tagColor: "hsl(226 72% 60%)",
    tagBg: "hsl(226 72% 14% / 0.08)",
    title: "Fintech & Digital Lending Infrastructure",
    body: "Warehouse lines, working capital revolvers, and term loans to fintech lenders and digital credit platforms. Every $1M in debt capital enables 500–2,000 new loans to underserved borrowers. This is the engine of the thesis.",
  },
  {
    num: "02",
    tag: "CROSS-CUTTING",
    tagColor: "hsl(var(--gold))",
    tagBg: "hsl(43 52% 55% / 0.08)",
    title: "Gender Lens Investing",
    body: "Women represent 55% of the global unbanked. Closing the gender credit gap is financial inclusion, executed with a gender lens. Facilities to women-led institutions and 2X Challenge-qualifying borrowers unlock concessional capital and represent a systematically underpriced segment.",
  },
  {
    num: "03",
    tag: "ADJACENT",
    tagColor: "hsl(158 40% 45%)",
    tagBg: "hsl(158 40% 45% / 0.08)",
    title: "Climate & Energy Transition",
    body: "Pay-as-you-go solar, mini-grids, and e-mobility are delivered via mobile-money-enabled micropayments, a fintech model at its core. Clean energy access and financial inclusion are the same transaction. 600 million Africans without electricity represent both a climate imperative and a credit market.",
  },
  {
    num: "04",
    tag: "ADJACENT",
    tagColor: "hsl(158 40% 45%)",
    tagBg: "hsl(158 40% 45% / 0.08)",
    title: "Agricultural Finance",
    body: "80 million African farmers receive agricultural payments in cash. Digitising agricultural supply chains via agri-fintech is the next frontier of inclusion, and a large, underserved credit market. Supply chain finance facilities to agri-fintechs generate inclusion at scale through every digital payment made to a smallholder farmer.",
  },
];

const marketStats = [
  { value: "$9B", label: "Unmet SME credit demand, Nigeria alone", source: "IFC, 2022" },
  { value: "1,000+", label: "Fintech companies operating in Africa, nearly tripled since 2020", source: "European Investment Bank, 2024" },
  { value: "$65B", label: "Projected Africa fintech revenue by 2030, 13x growth from today", source: "McKinsey & Company" },
  { value: "475M", label: "African mobile internet users by 2025, expanding addressable market for our borrowers", source: "GSMA, 2024" },
];

function VerticalCard({ v, index }: { v: typeof investmentVerticals[0]; index: number }) {
  const { ref, inView } = useInView(0.08);
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${index * 100}ms, transform 0.6s ease ${index * 100}ms`,
        background: "hsl(var(--card))",
        border: "1px solid hsl(var(--border))",
        borderRadius: "2px",
        padding: "2rem",
        display: "flex",
        flexDirection: "column" as const,
        gap: "1rem",
        position: "relative" as const,
      }}
    >
      {/* Large number */}
      <span
        style={{
          position: "absolute",
          top: "1.25rem",
          right: "1.5rem",
          fontFamily: "'Playfair Display', serif",
          fontSize: "2.5rem",
          fontWeight: 400,
          color: "hsl(var(--border))",
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        {v.num}
      </span>

      {/* Tag pill */}
      <span
        style={{
          display: "inline-flex",
          alignSelf: "flex-start",
          padding: "0.2rem 0.6rem",
          borderRadius: "2px",
          fontSize: "0.58rem",
          fontFamily: "'Inter', sans-serif",
          letterSpacing: "0.14em",
          textTransform: "uppercase" as const,
          fontWeight: 600,
          color: v.tagColor,
          background: v.tagBg,
          border: `1px solid ${v.tagColor}30`,
        }}
      >
        {v.tag}
      </span>

      {/* Title */}
      <h3
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.15rem",
          fontWeight: 400,
          lineHeight: 1.35,
          color: "hsl(var(--gold))",
          paddingRight: "2rem",
        }}
      >
        {v.title}
      </h3>

      {/* Body */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.875rem",
          lineHeight: 1.78,
          color: "hsl(var(--muted-foreground))",
          fontWeight: 400,
        }}
      >
        {v.body}
      </p>
    </div>
  );
}

function StatCard({ stat, index }: { stat: typeof marketStats[0]; index: number }) {
  const { ref, inView } = useInView(0.1);
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.55s ease ${index * 90}ms, transform 0.55s ease ${index * 90}ms`,
        padding: "1.5rem 1.75rem",
        borderLeft: "2px solid hsl(var(--gold) / 0.4)",
        background: "hsl(226 72% 16% / 0.04)",
      }}
    >
      <p
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
          fontWeight: 400,
          color: "hsl(45 30% 96%)",
          lineHeight: 1.1,
          marginBottom: "0.5rem",
        }}
      >
        {stat.value}
      </p>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.8rem",
          color: "hsl(45 15% 68%)",
          lineHeight: 1.6,
          marginBottom: "0.4rem",
        }}
      >
        {stat.label}
      </p>
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.65rem",
          letterSpacing: "0.06em",
          color: "hsl(45 12% 45%)",
          fontStyle: "italic",
        }}
      >
        {stat.source}
      </p>
    </div>
  );
}

function PGIFundSection() {
  const { ref, inView } = useInView(0.08);
  return (
    <section
      style={{
        background: "hsl(var(--hero-bg))",
        borderTop: "1px solid hsl(45 20% 75% / 0.1)",
        borderBottom: "1px solid hsl(45 20% 75% / 0.1)",
      }}
    >
      <div
        ref={ref}
        className="max-w-7xl mx-auto px-6 md:px-12 py-20"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <div className="grid md:grid-cols-3 gap-12 items-center">
          {/* Left — text */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.6)" }} />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.62rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase" as const,
                  color: "hsl(var(--gold))",
                }}
              >
                Investment Management
              </span>
            </div>

            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: "clamp(2rem, 3.5vw, 3.2rem)",
                lineHeight: 1.1,
                color: "hsl(45 30% 96%)",
                marginBottom: "1.5rem",
              }}
            >
              The Investment Vehicle:{" "}
              <span style={{ fontStyle: "italic", color: "hsl(var(--gold))" }}>PGI Fund</span>
            </h2>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                lineHeight: 1.82,
                color: "hsl(45 15% 68%)",
                marginBottom: "1.25rem",
                maxWidth: "520px",
              }}
            >
              PGI Fund is Pangea's alternative investment management platform, a private credit vehicle designed to give institutional investors structured, governed access to Africa's financial inclusion opportunity. Built to the standards of international capital markets, anchored in Nigeria, and connected to global investor networks.
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.95rem",
                lineHeight: 1.75,
                color: "hsl(var(--muted-foreground))",
                maxWidth: "520px",
                marginTop: "1rem",
              }}
            >
              The Fund is structured for institutional LPs: quarterly reporting, independent administration, institutional-grade documentation, and a rigorous ESG and impact measurement framework.
            </p>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.78rem",
                lineHeight: 1.7,
                color: "hsl(45 12% 45%)",
                maxWidth: "480px",
                fontStyle: "italic",
              }}
            >
              PGI Fund operates as a separate investment management entity. For investment terms, fund structure, and investor enquiries, please visit pgi.fund directly.
            </p>
          </div>

          {/* Middle — fund details table */}
          <div className="flex justify-center">
            <div style={{
              width: "100%",
              maxWidth: "300px",
              background: "hsl(226 72% 10% / 0.7)",
              border: "1px solid hsl(var(--gold) / 0.2)",
              borderRadius: "4px",
              overflow: "hidden",
            }}>
              {[
                { label: "Fund Type", value: "Private Credit — Senior Secured" },
                { label: "Geography", value: "West Africa — Nigeria First" },
                { label: "Currency", value: "USD-Denominated Facilities" },
                { label: "Target LP Base", value: "Institutional, DFI, Family Office" },
                { label: "Impact Framework", value: "IRIS+, 2X Challenge, TCFD", sub: "Quarterly impact reporting to LPs" },
              ].map((row, i, arr) => (
                <div
                  key={row.label}
                  style={{
                    padding: "1rem 1.25rem",
                    borderBottom: i < arr.length - 1 ? "1px solid hsl(var(--gold) / 0.1)" : "none",
                  }}
                >
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.6rem",
                    fontWeight: 600,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "hsl(var(--gold) / 0.7)",
                    marginBottom: "0.35rem",
                  }}>{row.label}</p>
                  <p style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "0.95rem",
                    fontWeight: 400,
                    color: "hsl(45 30% 92%)",
                    lineHeight: 1.4,
                  }}>{row.value}</p>
                  {row.sub && (
                    <p style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.68rem",
                      color: "hsl(45 12% 50%)",
                      marginTop: "0.2rem",
                    }}>{row.sub}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right — card */}
          <div className="flex justify-center md:justify-end">
            <div
              style={{
                border: "1px solid hsl(var(--gold) / 0.3)",
                borderRadius: "2px",
                padding: "2.5rem 3rem",
                textAlign: "center" as const,
                background: "hsl(226 72% 14% / 0.6)",
                backdropFilter: "blur(8px)",
                minWidth: "260px",
              }}
            >
              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 400,
                  fontSize: "1.5rem",
                  color: "hsl(var(--gold))",
                  marginBottom: "1rem",
                  letterSpacing: "0.02em",
                }}
              >
                pgi.fund
              </p>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.35rem", marginBottom: "1.75rem" }}>
                {["Alternative Investments", "Private Credit Platform", "Africa Financial Inclusion"].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.72rem",
                      color: "hsl(45 15% 60%)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href="https://pgi.fund"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase" as const,
                  color: "hsl(45 20% 12%)",
                  background: "hsl(var(--gold))",
                  padding: "0.7rem 1.5rem",
                  borderRadius: "2px",
                  textDecoration: "none",
                  transition: "background 0.25s ease",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "hsl(var(--gold-light))"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "hsl(var(--gold))"; }}
              >
                Visit PGI Fund →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function InvestmentThesis() {
  const navigate = useNavigate();
  const heroAnim = useInView(0.05);
  const introAnim = useInView(0.08);
  const marketAnim = useInView(0.05);

  return (
    <div style={{ background: "hsl(var(--background))", minHeight: "100vh" }}>
      <Navigation />

      {/* ── Hero ── */}
      <section
        style={{
          background: "hsl(var(--hero-bg))",
          paddingTop: "140px",
          paddingBottom: "90px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 10% 70%, hsl(226 55% 30% / 0.38) 0%, transparent 55%), radial-gradient(ellipse at 90% 20%, hsl(43 52% 30% / 0.1) 0%, transparent 50%)",
            pointerEvents: "none",
          }}
        />

        <div
          ref={heroAnim.ref}
          className="max-w-7xl mx-auto px-6 md:px-12 relative z-10"
          style={{
            opacity: heroAnim.inView ? 1 : 0,
            transform: heroAnim.inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 mb-10"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.72rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "hsl(45 15% 55%)",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "hsl(var(--gold))"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "hsl(45 15% 55%)"; }}
          >
            <ArrowLeft size={13} />
            Back
          </button>

          <div className="flex items-center gap-3 mb-8">
            <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.6)" }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.62rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "hsl(var(--gold))",
              }}
            >
              Investment Thesis
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontSize: "clamp(2.6rem, 5.5vw, 5rem)",
              letterSpacing: "-0.01em",
              lineHeight: 1.08,
              color: "hsl(45 30% 96%)",
              maxWidth: "800px",
            }}
          >
            Financial Inclusion Is the{" "}
            <span style={{ fontStyle: "italic", color: "hsl(var(--gold))" }}>Master Vertical</span>
          </h1>
        </div>
      </section>

      {/* ── Core thesis statement ── */}
      <section
        style={{
          background: "hsl(var(--background))",
          paddingTop: "72px",
          paddingBottom: "72px",
          borderBottom: "1px solid hsl(var(--border))",
        }}
      >
        <div
          ref={introAnim.ref}
          className="max-w-7xl mx-auto px-6 md:px-12"
          style={{
            opacity: introAnim.inView ? 1 : 0,
            transform: introAnim.inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          <div className="grid md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-5">
              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(1.2rem, 2vw, 1.65rem)",
                  fontWeight: 400,
                  lineHeight: 1.55,
                  color: "hsl(var(--foreground))",
                }}
              >
                Every major impact and return theme in African private credit flows through the financial inclusion thesis.
              </p>
            </div>
            <div className="md:col-span-7">
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.95rem",
                  lineHeight: 1.82,
                  color: "hsl(var(--muted-foreground))",
                  fontWeight: 400,
                  maxWidth: "560px",
                }}
              >
                We do not need to be a generalist to be diversified. We need to be a specialist in the right place. Africa's structural credit gap is not a temporary dislocation. It is the operating environment. Our thesis is built for it.
              </p>

              <div
                style={{
                  marginTop: "2rem",
                  paddingTop: "2rem",
                  borderTop: "1px solid hsl(var(--border))",
                  display: "flex",
                  gap: "2.5rem",
                  flexWrap: "wrap" as const,
                }}
              >
                {["Specialist Focus", "Structural Opportunity", "Diversified Exposure"].map((attr) => (
                  <div key={attr} style={{ display: "flex", flexDirection: "column" as const, gap: "0.4rem" }}>
                    <div style={{ width: "1.25rem", height: "2px", background: "hsl(var(--gold))", borderRadius: "1px" }} />
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.68rem",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase" as const,
                        color: "hsl(var(--muted-foreground))",
                        fontWeight: 500,
                      }}
                    >
                      {attr}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Investment Verticals ── */}
      <section style={{ padding: "80px 0 90px" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-3 mb-14">
            <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.5)" }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.62rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "hsl(var(--gold))",
              }}
            >
              Investment Verticals
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {investmentVerticals.map((v, i) => (
              <VerticalCard key={v.title} v={v} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PGI Fund ── */}
      <PGIFundSection />

      {/* ── The Market ── */}
      <section
        style={{
          background: "hsl(var(--hero-bg))",
          padding: "90px 0",
          borderTop: "1px solid hsl(45 20% 75% / 0.1)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left — market narrative */}
            <div
              ref={marketAnim.ref}
              style={{
                opacity: marketAnim.inView ? 1 : 0,
                transform: marketAnim.inView ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
              }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div style={{ width: "2rem", height: "1px", background: "hsl(var(--gold) / 0.5)" }} />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.62rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "hsl(var(--gold))",
                  }}
                >
                  The Market
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 400,
                  fontSize: "clamp(2rem, 3.5vw, 3.2rem)",
                  lineHeight: 1.12,
                  color: "hsl(45 30% 96%)",
                  marginBottom: "2.5rem",
                }}
              >
                Nigeria First.
                <br />
                <span style={{ fontStyle: "italic", color: "hsl(var(--gold))" }}>West Africa Next.</span>
                <br />
                Pan-African by Design.
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.875rem",
                    lineHeight: 1.82,
                    color: "hsl(45 15% 65%)",
                  }}
                >
                  Nigeria is the largest economy in Africa, home to one-third of the continent's entire fintech market, and the most data-rich financial inclusion environment on the continent. It is also one of the most dramatically undercredited economies relative to its size and GDP. This combination of enormous population, capital-hungry fintechs, and structural bank underserving is precisely the environment where structured private credit generates both superior returns and measurable impact.
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.875rem",
                    lineHeight: 1.82,
                    color: "hsl(45 15% 65%)",
                  }}
                >
                  Our West Africa anchor reflects a deliberate sequencing strategy. We build deep expertise, relationships, and track record in Nigeria before expanding into neighbouring markets. The regulatory frameworks, fintech ecosystems, and institutional networks are increasingly aligned across ECOWAS. Our Nigeria foundation is the natural launchpad.
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.875rem",
                    lineHeight: 1.82,
                    color: "hsl(45 15% 65%)",
                  }}
                >
                  And the opportunity is not closing. The $330B structural credit gap across Africa grows with every new fintech that scales, every new smartphone that connects, every new mobile money account that is opened. This is a decade-long investment thesis, not a fleeting window.
                </p>
              </div>
            </div>

            {/* Right — stats */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {marketStats.map((stat, i) => (
                <StatCard key={stat.value} stat={stat} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          background: "hsl(var(--background))",
          padding: "80px 0",
          borderTop: "1px solid hsl(var(--border))",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                color: "hsl(var(--foreground))",
                lineHeight: 1.2,
                marginBottom: "0.75rem",
              }}
            >
              Understand how we{" "}
              <span style={{ fontStyle: "italic", color: "hsl(var(--gold))" }}>structure the opportunity</span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                color: "hsl(var(--muted-foreground))",
                lineHeight: 1.7,
                maxWidth: "480px",
              }}
            >
              Our approach translates this thesis into institutional-grade credit instruments.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <button
              onClick={() => navigate("/our-approach")}
              style={{
                fontFamily: "'Inter', sans-serif",
                background: "hsl(var(--gold))",
                color: "hsl(45 20% 12%)",
                border: "none",
                padding: "0.875rem 1.75rem",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                cursor: "pointer",
                borderRadius: "2px",
                transition: "background 0.25s ease",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--gold-light))"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "hsl(var(--gold))"; }}
            >
              Our Approach
            </button>
            <button
              onClick={() => navigate("/#contact")}
              style={{
                fontFamily: "'Inter', sans-serif",
                background: "transparent",
                color: "hsl(var(--muted-foreground))",
                border: "1.5px solid hsl(var(--border))",
                padding: "0.875rem 1.75rem",
                fontSize: "0.8rem",
                fontWeight: 400,
                letterSpacing: "0.04em",
                cursor: "pointer",
                borderRadius: "2px",
                transition: "border-color 0.25s ease, color 0.25s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.borderColor = "hsl(var(--gold) / 0.4)";
                el.style.color = "hsl(var(--foreground))";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.borderColor = "hsl(var(--border))";
                el.style.color = "hsl(var(--muted-foreground))";
              }}
            >
              Investor Enquiry →
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
