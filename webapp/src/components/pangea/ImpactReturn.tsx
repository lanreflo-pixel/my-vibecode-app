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
    transform: show ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 0.9s ease ${delayMs}ms, transform 0.9s ease ${delayMs}ms`,
  });

  return (
    <section
      className="relative py-24 md:py-36 bg-background overflow-hidden"
      aria-labelledby="impact-return-heading"
    >
      {/* Top rule */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, hsl(var(--border)), transparent)",
        }}
      />

      {/* Decorative background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 30% 60%, hsl(var(--gold) / 0.04) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section label + headline */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className="max-w-4xl mb-14 md:mb-20"
        >
          <div style={fadeUp(headerInView, 0)} className="mb-6">
            <span className="label-mono">04 — The Thesis</span>
          </div>
          <div style={fadeUp(headerInView, 80)}>
            <div className="gold-rule mb-6" />
          </div>
          <h2
            id="impact-return-heading"
            style={{
              ...fadeUp(headerInView, 160),
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              fontStyle: "italic",
              fontSize: "clamp(2.2rem, 5vw, 4.5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.015em",
            }}
            className="text-foreground"
          >
            Impact and Return{" "}
            <span className="text-gold-shimmer not-italic">Are the Same Trade</span>
          </h2>
        </div>

        {/* Body text + emphasized line */}
        <div
          ref={bodyRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20"
        >
          <div style={fadeUp(bodyInView, 0)}>
            <p
              className="text-muted-foreground leading-relaxed mb-6"
              style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem", letterSpacing: "0.02em" }}
            >
              The structural credit gap that creates impact — the absence of formal credit for underserved
              Africans — is precisely the gap that generates premium risk-adjusted returns for lenders who
              can navigate it. The complexity premium, the scarcity premium, and the DFI impact arbitrage
              all flow from the same underlying market dynamic.
            </p>
          </div>
          <div style={fadeUp(bodyInView, 160)}>
            <div
              className="border-l-2 border-primary pl-6 h-full flex items-center"
            >
              <p
                className="pull-quote text-foreground"
                style={{ fontSize: "clamp(1rem, 1.8vw, 1.3rem)", lineHeight: 1.6 }}
              >
                "We do not trade return for impact. The thesis generates both."
              </p>
            </div>
          </div>
        </div>

        {/* Three premium rows */}
        <div
          ref={premiumsRef as React.RefObject<HTMLDivElement>}
          className="space-y-0 border-t border-border"
        >
          {premiums.map((item, i) => (
            <div
              key={item.label}
              className="border-b border-border grid grid-cols-1 md:grid-cols-3 gap-6 py-8 group hover:bg-secondary/30 transition-colors duration-400 px-2"
              style={fadeUp(premiumsInView, i * 120)}
            >
              {/* Gold left accent bar on hover */}
              <div className="md:col-span-1 flex items-start gap-4">
                <div
                  className="flex-shrink-0 mt-1"
                  style={{
                    width: "2px",
                    height: "1.4rem",
                    background: "hsl(var(--gold))",
                    opacity: 0.7,
                  }}
                />
                <h3
                  className="text-foreground"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 400,
                    fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.label}
                </h3>
              </div>
              <div className="md:col-span-2 flex items-center">
                <p
                  className="text-muted-foreground leading-relaxed"
                  style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.75rem", letterSpacing: "0.02em" }}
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
