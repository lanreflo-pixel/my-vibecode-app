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
    transform: show ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.8s ease ${delayMs}ms, transform 0.8s ease ${delayMs}ms`,
  });

  return (
    <section
      id="strategy"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "hsl(var(--hero-bg))" }}
    >
      {/* Subtle radial texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 80% 10%, hsl(158 60% 28% / 0.35) 0%, transparent 55%), radial-gradient(ellipse at 10% 90%, hsl(158 60% 12% / 0.4) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className="max-w-2xl mb-16 md:mb-20"
        >
          <div style={fadeUp(headerInView, 0)} className="mb-5">
            <span
              className="label-overline"
              style={{ color: "hsl(var(--gold))", opacity: 0.85 }}
            >
              03 — Investment Strategy
            </span>
          </div>

          <div style={fadeUp(headerInView, 80)} className="mb-6">
            <div
              style={{
                width: "2.5rem",
                height: "2px",
                background: "hsl(var(--gold) / 0.6)",
              }}
            />
          </div>

          <h2
            style={{
              ...fadeUp(headerInView, 160),
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontSize: "clamp(2rem, 4vw, 3.25rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
              color: "hsl(45 30% 94%)",
            }}
            className="mb-4"
          >
            Four Sectors. One Coherent Thesis.
          </h2>

          <p
            style={{
              ...fadeUp(headerInView, 260),
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.875rem",
              letterSpacing: "0.01em",
              lineHeight: 1.7,
              color: "hsl(158 20% 70%)",
            }}
          >
            Financial inclusion is the trunk from which every other investment theme branches.
          </p>
        </div>

        {/* 2x2 Sector grid */}
        <div
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 sm:grid-cols-2 gap-px mb-20"
          style={{
            background: "hsl(158 40% 14%)",
            border: "1px solid hsl(158 30% 28% / 0.5)",
          }}
        >
          {sectors.map((sector, i) => (
            <div
              key={sector.number}
              className="pangea-card group cursor-default p-8 md:p-10"
              style={{
                ...fadeUp(gridInView, i * 110),
                background: "hsl(158 40% 20% / 0.55)",
                backdropFilter: "blur(4px)",
                border: "1px solid hsl(158 30% 30% / 0.3)",
                transition:
                  "background 0.4s ease, box-shadow 0.4s ease, transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background =
                  "hsl(158 40% 22% / 0.75)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background =
                  "hsl(158 40% 20% / 0.55)";
              }}
            >
              {/* Sector number in gold */}
              <div
                className="mb-5"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.22em",
                  color: "hsl(var(--gold))",
                  opacity: 0.9,
                }}
              >
                {sector.number}
              </div>

              <h3
                className="mb-3"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 400,
                  fontSize: "clamp(1.25rem, 2vw, 1.6rem)",
                  letterSpacing: "-0.01em",
                  lineHeight: 1.2,
                  color: "hsl(45 30% 93%)",
                }}
              >
                {sector.title}
              </h3>

              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.84rem",
                  lineHeight: 1.75,
                  color: "hsl(158 15% 65%)",
                }}
              >
                {sector.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom centered quote block */}
        <div
          ref={quoteRef as React.RefObject<HTMLDivElement>}
          className="max-w-3xl mx-auto text-center"
          style={fadeUp(quoteInView, 0)}
        >
          <div
            className="relative px-10 py-12"
            style={{
              border: "1px solid hsl(var(--gold) / 0.22)",
              background: "hsl(158 40% 15% / 0.6)",
            }}
          >
            {/* Corner accents */}
            <span
              className="absolute top-0 left-0 w-6 h-6"
              style={{
                borderTop: "1.5px solid hsl(var(--gold) / 0.55)",
                borderLeft: "1.5px solid hsl(var(--gold) / 0.55)",
              }}
            />
            <span
              className="absolute top-0 right-0 w-6 h-6"
              style={{
                borderTop: "1.5px solid hsl(var(--gold) / 0.55)",
                borderRight: "1.5px solid hsl(var(--gold) / 0.55)",
              }}
            />
            <span
              className="absolute bottom-0 left-0 w-6 h-6"
              style={{
                borderBottom: "1.5px solid hsl(var(--gold) / 0.55)",
                borderLeft: "1.5px solid hsl(var(--gold) / 0.55)",
              }}
            />
            <span
              className="absolute bottom-0 right-0 w-6 h-6"
              style={{
                borderBottom: "1.5px solid hsl(var(--gold) / 0.55)",
                borderRight: "1.5px solid hsl(var(--gold) / 0.55)",
              }}
            />

            <p
              className="pull-quote"
              style={{
                fontSize: "clamp(1rem, 1.8vw, 1.3rem)",
                lineHeight: 1.75,
                color: "hsl(45 25% 86%)",
              }}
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
