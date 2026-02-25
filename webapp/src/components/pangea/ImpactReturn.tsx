import { useInView } from "@/hooks/useInView";

const premiums = [
  {
    label: "Complexity Premium",
    description:
      "Operating in markets where few institutional lenders have the expertise or infrastructure commands a structural yield advantage.",
  },
  {
    label: "Scarcity Premium",
    description:
      "Debt capital is scarce relative to the opportunity. Scarcity means terms, pricing, and covenant control favor the lender.",
  },
  {
    label: "DFI Impact Arbitrage",
    description:
      "Development finance institutions co-invest at concessional rates alongside commercial capital, directly enhancing risk-adjusted returns.",
  },
];

export default function ImpactReturn() {
  const [headerRef, headerInView] = useInView(0.1);
  const [bodyRef, bodyInView] = useInView(0.1);
  const [premiumsRef, premiumsInView] = useInView(0.08);

  const fadeUp = (show: boolean, delayMs = 0) => ({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.8s ease ${delayMs}ms, transform 0.8s ease ${delayMs}ms`,
  });

  return (
    <section
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "hsl(var(--background))" }}
      aria-labelledby="impact-return-heading"
    >
      {/* Top border */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: "1px", background: "hsl(var(--border))" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section label + large italic heading */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className="max-w-4xl mb-16 md:mb-20"
        >
          <div style={fadeUp(headerInView, 0)} className="mb-5">
            <span className="label-overline">04 — The Thesis</span>
          </div>

          <div style={fadeUp(headerInView, 80)} className="mb-7">
            <div className="green-rule" />
          </div>

          <h2
            id="impact-return-heading"
            style={{
              ...fadeUp(headerInView, 160),
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontStyle: "italic",
              fontSize: "clamp(2.2rem, 5vw, 4.25rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.015em",
              color: "hsl(var(--foreground))",
            }}
          >
            Impact and Return{" "}
            <span
              style={{
                fontStyle: "normal",
                color: "hsl(var(--primary))",
              }}
            >
              Are the Same Trade
            </span>
          </h2>
        </div>

        {/* Body text + pull quote side-by-side */}
        <div
          ref={bodyRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20"
        >
          <div style={fadeUp(bodyInView, 0)}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                lineHeight: 1.85,
                color: "hsl(var(--muted-foreground))",
              }}
            >
              The structural credit gap that creates impact — the absence of formal credit for
              underserved Africans — is precisely the gap that generates premium risk-adjusted
              returns for lenders who can navigate it. The complexity premium, the scarcity
              premium, and the DFI impact arbitrage all flow from the same underlying market
              dynamic.
            </p>
          </div>

          <div style={fadeUp(bodyInView, 160)}>
            <div
              style={{
                borderLeft: "3px solid hsl(var(--primary))",
                paddingLeft: "1.5rem",
              }}
              className="h-full flex items-center"
            >
              <p
                className="pull-quote"
                style={{
                  fontSize: "clamp(1rem, 1.8vw, 1.25rem)",
                  lineHeight: 1.7,
                  color: "hsl(var(--foreground))",
                }}
              >
                "We do not trade return for impact.
                The thesis generates both."
              </p>
            </div>
          </div>
        </div>

        {/* Three premium rows — table-like with green accent bars */}
        <div
          ref={premiumsRef as React.RefObject<HTMLDivElement>}
          style={{ borderTop: "1px solid hsl(var(--border))" }}
        >
          {premiums.map((item, i) => (
            <div
              key={item.label}
              className="group"
              style={{
                ...fadeUp(premiumsInView, i * 120),
                borderBottom: "1px solid hsl(var(--border))",
                display: "grid",
                gridTemplateColumns: "1fr 2fr",
                gap: "2rem",
                padding: "2rem 0",
                transition: "background 0.25s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background =
                  "hsl(var(--surface))";
                (e.currentTarget as HTMLDivElement).style.marginLeft = "-1.5rem";
                (e.currentTarget as HTMLDivElement).style.paddingLeft = "1.5rem";
                (e.currentTarget as HTMLDivElement).style.marginRight = "-1.5rem";
                (e.currentTarget as HTMLDivElement).style.paddingRight = "1.5rem";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "transparent";
                (e.currentTarget as HTMLDivElement).style.marginLeft = "0";
                (e.currentTarget as HTMLDivElement).style.paddingLeft = "0";
                (e.currentTarget as HTMLDivElement).style.marginRight = "0";
                (e.currentTarget as HTMLDivElement).style.paddingRight = "0";
              }}
            >
              {/* Label with green accent bar */}
              <div className="flex items-start gap-4">
                <div
                  style={{
                    flexShrink: 0,
                    marginTop: "0.35rem",
                    width: "3px",
                    height: "1.5rem",
                    background: "hsl(var(--primary))",
                    borderRadius: "2px",
                  }}
                />
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 400,
                    fontSize: "clamp(1.1rem, 1.8vw, 1.45rem)",
                    lineHeight: 1.25,
                    letterSpacing: "-0.01em",
                    color: "hsl(var(--foreground))",
                  }}
                >
                  {item.label}
                </h3>
              </div>

              {/* Description */}
              <div className="flex items-center">
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.875rem",
                    lineHeight: 1.8,
                    color: "hsl(var(--muted-foreground))",
                  }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
