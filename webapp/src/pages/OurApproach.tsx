import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/pangea/Navigation";
import Footer from "@/components/pangea/Footer";

function useInView(threshold = 0.15) {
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

export default function OurApproach() {
  const navigate = useNavigate();
  const heroSection = useInView(0.05);
  const introSection = useInView(0.1);

  return (
    <div style={{ background: "hsl(var(--background))", minHeight: "100vh" }}>
      <Navigation />

      {/* ── Hero ── */}
      <section
        style={{
          background: "hsl(var(--hero-bg))",
          paddingTop: "140px",
          paddingBottom: "80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle radial glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 15% 60%, hsl(226 55% 30% / 0.35) 0%, transparent 55%), radial-gradient(ellipse at 85% 20%, hsl(43 52% 30% / 0.12) 0%, transparent 50%)",
            pointerEvents: "none",
          }}
        />

        <div
          ref={heroSection.ref}
          className="max-w-7xl mx-auto px-6 md:px-12 relative z-10"
          style={{
            opacity: heroSection.inView ? 1 : 0,
            transform: heroSection.inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {/* Back link */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 mb-10 group"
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

          {/* Overline */}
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
              Our Approach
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
              maxWidth: "700px",
            }}
          >
            How Pangea{" "}
            <span style={{ fontStyle: "italic", color: "hsl(var(--gold))" }}>Creates Value</span>
          </h1>
        </div>
      </section>

      {/* ── Intro ── */}
      <section
        style={{
          background: "hsl(var(--background))",
          paddingTop: "72px",
          paddingBottom: "64px",
          borderBottom: "1px solid hsl(var(--border))",
        }}
      >
        <div
          ref={introSection.ref}
          className="max-w-7xl mx-auto px-6 md:px-12"
          style={{
            opacity: introSection.inView ? 1 : 0,
            transform: introSection.inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}
        >
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
            <div>
              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                  fontWeight: 400,
                  lineHeight: 1.55,
                  color: "hsl(var(--foreground))",
                }}
              >
                We do invest in fintechs. We are the debt infrastructure behind financial inclusion platforms in Africa, the warehouse line that allows a Nigerian digital lender to grow from 5,000 to 50,000 borrowers.
              </p>
            </div>
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: 400,
                  lineHeight: 1.8,
                  color: "hsl(var(--muted-foreground))",
                }}
              >
                Our return is contractual. Our impact is measurable. Our approach is institutional.
              </p>

              {/* Three attributes */}
              <div className="flex gap-8 mt-8">
                {["Contractual Return", "Measurable Impact", "Institutional Grade"].map((attr) => (
                  <div key={attr} style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <div
                      style={{
                        width: "1.25rem",
                        height: "2px",
                        background: "hsl(var(--gold))",
                        borderRadius: "1px",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.68rem",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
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

      {/* ── The Debt Investor's Lens ── */}
      <section style={{ padding: "80px 0 100px" }}>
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
              Our Lens
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left — headline */}
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 400,
                  fontSize: "clamp(2rem, 3.8vw, 3.2rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.015em",
                  color: "hsl(var(--foreground))",
                  marginBottom: "1.5rem",
                }}
              >
                We are Capital Aggregators{" "}
                <span style={{ fontStyle: "italic", color: "hsl(var(--gold))" }}>
                  and Economic Athletes…
                </span>
              </h2>
              <div style={{ width: "2.5rem", height: "2px", background: "hsl(var(--gold) / 0.6)" }} />
            </div>

            {/* Right — body text */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 400,
                  fontSize: "1.25rem",
                  color: "hsl(var(--foreground))",
                  letterSpacing: "-0.01em",
                }}
              >
                The Debt Investor's Lens
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.9375rem",
                  lineHeight: 1.8,
                  color: "hsl(var(--muted-foreground))",
                }}
              >
                Pangea structures senior secured debt facilities to proven operators in West Africa and beyond. Our facilities are USD-denominated, senior-secured, and covenant-rich. We sit at the top of the capital stack, with legal frameworks designed for institutional investors.
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.9375rem",
                  lineHeight: 1.8,
                  color: "hsl(var(--muted-foreground))",
                }}
              >
                Every borrower undergoes rigorous credit underwriting: operating history, portfolio quality, team assessment, regulatory compliance, and ESG alignment. We lend where we have conviction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section
        style={{
          background: "hsl(var(--hero-bg))",
          padding: "80px 0",
          borderTop: "1px solid hsl(45 20% 75% / 0.1)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                color: "hsl(45 30% 96%)",
                lineHeight: 1.2,
                marginBottom: "0.75rem",
              }}
            >
              Ready to deploy{" "}
              <span style={{ fontStyle: "italic", color: "hsl(var(--gold))" }}>alongside us?</span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                color: "hsl(45 12% 58%)",
                lineHeight: 1.7,
                maxWidth: "480px",
              }}
            >
              We work with institutional investors, family offices, and development finance institutions
              seeking risk-adjusted exposure to Africa's private credit opportunity.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <button
              onClick={() => navigate("/#contact")}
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
              Investor Enquiry
            </button>
            <button
              onClick={() => navigate("/what-we-do")}
              style={{
                fontFamily: "'Inter', sans-serif",
                background: "transparent",
                color: "hsl(45 20% 78%)",
                border: "1.5px solid hsl(45 20% 75% / 0.35)",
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
                el.style.borderColor = "hsl(45 30% 75% / 0.6)";
                el.style.color = "hsl(45 30% 95%)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.borderColor = "hsl(45 20% 75% / 0.35)";
                el.style.color = "hsl(45 20% 78%)";
              }}
            >
              What We Do →
            </button>
          </div>
        </div>
      </section>

      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, hsl(var(--border) / 0.35), transparent)" }} />

      <Footer />
    </div>
  );
}
