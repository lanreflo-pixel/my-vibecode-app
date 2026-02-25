import { useRef } from "react";
import { useInView } from "@/hooks/useInView";

const stats = [
  { value: "$331B", label: "Estimated credit gap" },
  { value: "54", label: "African nations, one thesis" },
  { value: "2x", label: "GDP growth vs. global avg." },
];

export default function TheProblem() {
  const [sectionRef, sectionInView] = useInView(0.1);
  const [statsRef, statsInView] = useInView(0.15);

  const fadeUp = (show: boolean, delayMs = 0) => ({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 0.9s ease ${delayMs}ms, transform 0.9s ease ${delayMs}ms`,
  });

  return (
    <section
      id="thesis"
      className="relative py-24 md:py-36 bg-background overflow-hidden"
    >
      {/* Subtle texture line */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, hsl(var(--border)), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start"
        >
          {/* Left — text */}
          <div>
            <div style={fadeUp(sectionInView, 0)} className="mb-6">
              <span className="label-mono">01 — The Problem</span>
            </div>
            <div style={fadeUp(sectionInView, 100)}>
              <div className="gold-rule mb-6" />
            </div>

            <h2
              style={{
                ...fadeUp(sectionInView, 180),
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.01em",
              }}
              className="text-foreground mb-8"
            >
              The Credit Gap Is Structural.{" "}
              <span className="italic text-primary">Not Cyclical.</span>
            </h2>

            <div style={fadeUp(sectionInView, 280)} className="space-y-5">
              <p
                className="text-muted-foreground leading-relaxed"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem", letterSpacing: "0.02em" }}
              >
                Africa has made remarkable progress in financial account ownership. Mobile money has connected
                hundreds of millions of people to the financial system for the first time. But account ownership
                is not the same as financial access. The real crisis — and the real opportunity — is the credit gap.
              </p>
              <p
                className="text-muted-foreground leading-relaxed"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem", letterSpacing: "0.02em" }}
              >
                African banks are constrained by short-term deposit bases, rigid collateral requirements, and
                capital adequacy rules designed for a different kind of economy. They will not solve this problem.
                Fintechs can reach the underserved, but they need debt capital to lend at scale. Private credit
                is the missing infrastructure.
              </p>
            </div>

            {/* Pull quote */}
            <div
              style={{
                ...fadeUp(sectionInView, 420),
                borderLeft: "2px solid hsl(var(--gold))",
                paddingLeft: "1.5rem",
                marginTop: "2.5rem",
              }}
            >
              <blockquote
                className="pull-quote text-foreground"
                style={{ fontSize: "clamp(1rem, 1.8vw, 1.25rem)", lineHeight: 1.5 }}
              >
                "Financial inclusion is not the nicest thing to do with private capital in Africa.
                It is the most commercially rational thing to do."
              </blockquote>
              <cite
                className="block mt-3 text-muted-foreground not-italic"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.15em" }}
              >
                — The Pangea Investment Thesis, 2026
              </cite>
            </div>
          </div>

          {/* Right — stats */}
          <div
            ref={statsRef as React.RefObject<HTMLDivElement>}
            className="lg:pt-20 space-y-4"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.value}
                className="pangea-card border border-border bg-card p-8"
                style={{
                  ...fadeUp(statsInView, i * 130),
                }}
              >
                <div
                  className="text-gold-shimmer"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 300,
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {stat.value}
                </div>
                <p
                  className="text-muted-foreground mt-2"
                  style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", letterSpacing: "0.12em" }}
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
