import { useInView } from "@/hooks/useInView";

const pillars = [
  {
    number: "01",
    title: "Contractual Returns",
    body: "Our return is contractual, not equity-dependent. We are senior lenders to proven fintech operators.",
  },
  {
    number: "02",
    title: "Measurable Impact",
    body: "Every loan we fund has a traceable end borrower. Impact is not a narrative — it is a data point.",
  },
  {
    number: "03",
    title: "Institutional Discipline",
    body: "We operate with the rigor of a tier-1 credit desk. Covenant packages, reporting standards, and legal frameworks built for institutional LPs.",
  },
];

export default function OurApproach() {
  const [sectionRef, sectionInView] = useInView(0.08);
  const [pillarsRef, pillarsInView] = useInView(0.1);
  const [bottomRef, bottomInView] = useInView(0.1);

  const fadeUp = (show: boolean, delayMs = 0) => ({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 0.9s ease ${delayMs}ms, transform 0.9s ease ${delayMs}ms`,
  });

  return (
    <section
      id="approach"
      className="relative py-24 md:py-36 bg-background overflow-hidden"
    >
      {/* Section top rule */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, hsl(var(--border)), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className="max-w-3xl mb-16 md:mb-20"
        >
          <div style={fadeUp(sectionInView, 0)} className="mb-6">
            <span className="label-mono">02 — Our Approach</span>
          </div>
          <div style={fadeUp(sectionInView, 80)}>
            <div className="gold-rule mb-6" />
          </div>
          <h2
            style={{
              ...fadeUp(sectionInView, 160),
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}
            className="text-foreground mb-6"
          >
            How Pangea Creates Value
          </h2>
          <p
            style={{
              ...fadeUp(sectionInView, 260),
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.8rem",
              letterSpacing: "0.02em",
              lineHeight: 1.8,
            }}
            className="text-muted-foreground max-w-xl"
          >
            We do not invest in fintechs. We are the debt infrastructure behind them — the warehouse
            line that allows a Nigerian digital lender to grow from 5,000 to 50,000 borrowers.
          </p>
        </div>

        {/* Three pillars */}
        <div
          ref={pillarsRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
        >
          {pillars.map((pillar, i) => (
            <div
              key={pillar.number}
              className="pangea-card border border-border bg-card p-8 group hover:border-primary/30 transition-colors duration-500"
              style={fadeUp(pillarsInView, i * 120)}
            >
              <div
                className="label-mono mb-6 block"
                style={{ fontSize: "0.7rem", letterSpacing: "0.25em", color: "hsl(var(--gold) / 0.5)" }}
              >
                {pillar.number}
              </div>
              <h3
                className="text-foreground mb-4"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 400,
                  fontSize: "1.5rem",
                  letterSpacing: "-0.01em",
                }}
              >
                {pillar.title}
              </h3>
              <p
                className="text-muted-foreground leading-relaxed"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.75rem", letterSpacing: "0.02em" }}
              >
                {pillar.body}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom editorial block */}
        <div
          ref={bottomRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-t border-border pt-16"
        >
          <div style={fadeUp(bottomInView, 0)}>
            <h3
              className="text-foreground mb-5"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)",
                letterSpacing: "-0.01em",
                lineHeight: 1.15,
              }}
            >
              Financial Inclusion Is the{" "}
              <span className="italic text-primary">Master Vertical</span>
            </h3>
          </div>
          <div style={fadeUp(bottomInView, 160)}>
            <p
              className="text-muted-foreground leading-relaxed"
              style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.78rem", letterSpacing: "0.02em" }}
            >
              Every major impact and return theme in African private credit flows through the financial
              inclusion thesis. We do not need to be a generalist to be diversified. We need to be a
              specialist in the right place.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
