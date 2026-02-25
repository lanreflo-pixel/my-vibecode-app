import { useInView } from "@/hooks/useInView";

const stats = [
  {
    value: "$331B",
    label: "Estimated credit gap",
    note: "across Sub-Saharan Africa",
  },
  {
    value: "54",
    label: "African nations, one thesis",
    note: "unified under financial inclusion",
  },
  {
    value: "2x",
    label: "GDP growth vs. global avg.",
    note: "driven by demographic expansion",
  },
];

export default function TheProblem() {
  const [sectionRef, sectionInView] = useInView(0.1);
  const [statsRef, statsInView] = useInView(0.12);

  const fadeUp = (show: boolean, delayMs = 0) => ({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.8s ease ${delayMs}ms, transform 0.8s ease ${delayMs}ms`,
  });

  return (
    <section
      id="thesis"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "hsl(var(--background))" }}
    >
      {/* Top border rule */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, hsl(var(--border)), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start"
        >
          {/* Left — text column */}
          <div>
            {/* Section label */}
            <div style={fadeUp(sectionInView, 0)} className="mb-5">
              <span className="label-overline">01 — The Problem</span>
            </div>

            {/* Green rule */}
            <div style={fadeUp(sectionInView, 80)}>
              <div className="green-rule mb-7" />
            </div>

            {/* Heading */}
            <h2
              style={{
                ...fadeUp(sectionInView, 160),
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: "clamp(2rem, 3.8vw, 3.25rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.015em",
              }}
              className="text-foreground mb-8"
            >
              The Credit Gap Is Structural.{" "}
              <span
                className="italic"
                style={{ color: "hsl(var(--green))" }}
              >
                Not Cyclical.
              </span>
            </h2>

            {/* Body copy */}
            <div
              style={fadeUp(sectionInView, 260)}
              className="space-y-5"
            >
              <p
                className="text-muted-foreground leading-relaxed"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.9375rem",
                  lineHeight: 1.75,
                }}
              >
                Africa has made remarkable progress in financial account
                ownership. Mobile money has connected hundreds of millions of
                people to the financial system for the first time. But account
                ownership is not the same as financial access. The real crisis
                — and the real opportunity — is the credit gap.
              </p>
              <p
                className="text-muted-foreground leading-relaxed"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.9375rem",
                  lineHeight: 1.75,
                }}
              >
                African banks are constrained by short-term deposit bases,
                rigid collateral requirements, and capital adequacy rules
                designed for a different kind of economy. Fintechs can reach
                the underserved, but they need debt capital to lend at scale.
                Private credit is the missing infrastructure.
              </p>
            </div>

            {/* Pull quote — green left border per spec */}
            <div
              style={{
                ...fadeUp(sectionInView, 380),
                borderLeft: "3px solid hsl(var(--green))",
                paddingLeft: "1.5rem",
                marginTop: "2.5rem",
              }}
            >
              <blockquote
                className="pull-quote text-foreground"
                style={{
                  fontSize: "clamp(1rem, 1.7vw, 1.2rem)",
                  lineHeight: 1.6,
                  color: "hsl(var(--foreground))",
                }}
              >
                "Financial inclusion is not the nicest thing to do with private
                capital in Africa. It is the most commercially rational thing
                to do."
              </blockquote>
              <cite
                className="block mt-3 not-italic label-overline"
                style={{
                  color: "hsl(var(--muted-foreground))",
                  fontSize: "0.62rem",
                  letterSpacing: "0.14em",
                }}
              >
                — The Pangea Investment Thesis, 2026
              </cite>
            </div>
          </div>

          {/* Right — stat cards */}
          <div
            ref={statsRef as React.RefObject<HTMLDivElement>}
            className="lg:pt-16 space-y-4"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.value}
                className="pangea-card"
                style={{
                  ...fadeUp(statsInView, i * 120),
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderLeft: "3px solid hsl(var(--green))",
                  borderRadius: "6px",
                  padding: "2rem 2rem 2rem 1.75rem",
                  boxShadow:
                    "0 1px 4px hsl(210 20% 12% / 0.04), 0 4px 16px hsl(210 20% 12% / 0.05)",
                }}
              >
                {/* Large Playfair number in deep green */}
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 500,
                    fontSize: "clamp(2.75rem, 5vw, 4rem)",
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                    color: "hsl(var(--green))",
                  }}
                >
                  {stat.value}
                </div>

                {/* Label */}
                <p
                  className="mt-3"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "hsl(var(--foreground))",
                    lineHeight: 1.4,
                  }}
                >
                  {stat.label}
                </p>

                {/* Sub-note */}
                <p
                  className="mt-1"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.78rem",
                    color: "hsl(var(--muted-foreground))",
                    lineHeight: 1.5,
                  }}
                >
                  {stat.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border rule */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, hsl(var(--border)), transparent)",
        }}
      />
    </section>
  );
}
