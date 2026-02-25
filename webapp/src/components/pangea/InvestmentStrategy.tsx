import { useInView } from "@/hooks/useInView";

const sectors = [
  {
    number: "01",
    title: "Consumer Lending",
    description:
      "Digital lenders extending credit to underserved households and micro-entrepreneurs. The front line of financial inclusion.",
  },
  {
    number: "02",
    title: "SME Finance",
    description:
      "Working capital and growth financing for Africa's small businesses — the engine of job creation and economic mobility.",
  },
  {
    number: "03",
    title: "AgriFinance",
    description:
      "Credit solutions for smallholder farmers and agricultural value chains, unlocking productivity and food security.",
  },
  {
    number: "04",
    title: "Climate & Energy",
    description:
      "Financing the transition to distributed energy access — solar, clean cooking, sustainable infrastructure.",
  },
];

export default function InvestmentStrategy() {
  const [headerRef, headerInView] = useInView(0.1);
  const [gridRef, gridInView] = useInView(0.08);
  const [quoteRef, quoteInView] = useInView(0.1);

  const fadeUp = (show: boolean, delayMs = 0) => ({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 0.9s ease ${delayMs}ms, transform 0.9s ease ${delayMs}ms`,
  });

  return (
    <section
      id="strategy"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "hsl(var(--deep))" }}
    >
      {/* Top rule */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.4), transparent)",
        }}
      />

      {/* Subtle background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 70% 20%, hsl(var(--gold) / 0.04) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className="max-w-2xl mb-16 md:mb-20"
        >
          <div style={fadeUp(headerInView, 0)} className="mb-6">
            <span className="label-mono">03 — Investment Strategy</span>
          </div>
          <div style={fadeUp(headerInView, 80)}>
            <div className="gold-rule mb-6" />
          </div>
          <h2
            style={{
              ...fadeUp(headerInView, 160),
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}
            className="text-foreground mb-4"
          >
            Four Sectors. One Coherent Thesis.
          </h2>
          <p
            style={{
              ...fadeUp(headerInView, 260),
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.78rem",
              letterSpacing: "0.04em",
            }}
            className="text-muted-foreground"
          >
            Financial inclusion is the trunk from which every other investment theme branches.
          </p>
        </div>

        {/* 2x2 Sector grid */}
        <div
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 sm:grid-cols-2 gap-px mb-16"
          style={{ border: "1px solid hsl(var(--border))" }}
        >
          {sectors.map((sector, i) => (
            <div
              key={sector.number}
              className="pangea-card bg-card p-8 md:p-10 group hover:bg-secondary transition-colors duration-500 cursor-default"
              style={fadeUp(gridInView, i * 100)}
            >
              <div
                className="label-mono mb-5 block"
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.22em",
                  color: "hsl(var(--gold) / 0.6)",
                }}
              >
                {sector.number}
              </div>
              <h3
                className="text-foreground mb-3 group-hover:text-primary transition-colors duration-500"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 400,
                  fontSize: "clamp(1.3rem, 2vw, 1.75rem)",
                  letterSpacing: "-0.01em",
                }}
              >
                {sector.title}
              </h3>
              <p
                className="text-muted-foreground leading-relaxed"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.73rem", letterSpacing: "0.02em" }}
              >
                {sector.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom quote block */}
        <div
          ref={quoteRef as React.RefObject<HTMLDivElement>}
          className="max-w-4xl mx-auto text-center"
          style={fadeUp(quoteInView, 0)}
        >
          <div
            className="py-12 px-8 border border-primary/20 bg-primary/5"
            style={{ position: "relative" }}
          >
            {/* Decorative corners */}
            <div
              className="absolute top-0 left-0 w-8 h-8"
              style={{ borderTop: "1px solid hsl(var(--gold))", borderLeft: "1px solid hsl(var(--gold))" }}
            />
            <div
              className="absolute top-0 right-0 w-8 h-8"
              style={{ borderTop: "1px solid hsl(var(--gold))", borderRight: "1px solid hsl(var(--gold))" }}
            />
            <div
              className="absolute bottom-0 left-0 w-8 h-8"
              style={{ borderBottom: "1px solid hsl(var(--gold))", borderLeft: "1px solid hsl(var(--gold))" }}
            />
            <div
              className="absolute bottom-0 right-0 w-8 h-8"
              style={{ borderBottom: "1px solid hsl(var(--gold))", borderRight: "1px solid hsl(var(--gold))" }}
            />

            <p
              className="pull-quote text-foreground"
              style={{ fontSize: "clamp(1rem, 2vw, 1.4rem)", lineHeight: 1.7 }}
            >
              "The gap is structural. The capital is scarce. The returns are contractual.
              The impact is measurable. The tailwinds are accelerating."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
