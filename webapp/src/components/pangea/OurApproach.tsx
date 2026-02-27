import { useInView } from "@/hooks/useInView";

const pillars = [
  {
    number: "01",
    title: "Contractual Returns",
    body: "Our return is contractual, not equity-dependent. We are senior lenders to proven fintech operators — the coupon is fixed, the covenant is legal.",
  },
  {
    number: "02",
    title: "Measurable Impact",
    body: "Every loan we fund has a traceable end borrower. Impact is not a narrative — it is a data point. We report on it with the same rigour as financial returns.",
  },
  {
    number: "03",
    title: "Institutional Discipline",
    body: "We operate with the rigour of a tier-1 credit desk. Covenant packages, reporting standards, and legal frameworks built for institutional LPs.",
  },
];

export default function OurApproach() {
  const [sectionRef, sectionInView] = useInView(0.08);
  const [pillarsRef, pillarsInView] = useInView(0.1);
  const [bottomRef, bottomInView] = useInView(0.1);

  const fadeUp = (show: boolean, delayMs = 0) => ({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.8s ease ${delayMs}ms, transform 0.8s ease ${delayMs}ms`,
  });

  return (
    <section
      id="approach"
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
        {/* Section header */}
        <div
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className="max-w-2xl mb-16 md:mb-20"
        >
          <div style={fadeUp(sectionInView, 0)} className="mb-5">
            <span className="label-overline">02 — Our Approach</span>
          </div>

          <div style={fadeUp(sectionInView, 80)}>
            <div className="green-rule mb-7" />
          </div>

          <h2
            style={{
              ...fadeUp(sectionInView, 160),
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontSize: "clamp(2rem, 3.8vw, 3.25rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.015em",
            }}
            className="text-foreground mb-6"
          >
            How Pangea Creates Value
          </h2>

          <p
            style={{
              ...fadeUp(sectionInView, 260),
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.9375rem",
              lineHeight: 1.75,
            }}
            className="text-muted-foreground max-w-xl"
          >
            We do invest in fintechs. We are the debt infrastructure behind financial inclusion platforms in Africa, the warehouse line that allows a Nigerian digital lender to grow from 5,000 to 50,000 borrowers. Our return is contractual. Our impact is measurable. Our approach is institutional.
          </p>
        </div>

        {/* Three pillar cards — on surface background */}
        <div
          ref={pillarsRef as React.RefObject<HTMLDivElement>}
          className="rounded-lg mb-20"
          style={{
            background: "hsl(var(--surface))",
            padding: "2.5rem 2rem",
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.number}
                className="pangea-card group"
                style={{
                  ...fadeUp(pillarsInView, i * 120),
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                  padding: "2rem",
                  boxShadow:
                    "0 1px 3px hsl(210 20% 12% / 0.04), 0 4px 12px hsl(210 20% 12% / 0.04)",
                  transition:
                    "box-shadow 0.3s ease, transform 0.3s ease, border-color 0.3s ease",
                }}
              >
                {/* Numbered label */}
                <div className="mb-5">
                  <span
                    className="label-overline"
                    style={{ fontSize: "0.65rem", letterSpacing: "0.2em" }}
                  >
                    {pillar.number}
                  </span>
                </div>

                {/* Green accent line that grows on hover */}
                <div
                  className="mb-5"
                  style={{
                    width: "2rem",
                    height: "2px",
                    background: "hsl(var(--green))",
                    transition: "width 0.3s ease",
                  }}
                />

                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 400,
                    fontSize: "1.375rem",
                    letterSpacing: "-0.01em",
                    lineHeight: 1.25,
                    color: "hsl(var(--foreground))",
                  }}
                  className="mb-4"
                >
                  {pillar.title}
                </h3>

                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.875rem",
                    lineHeight: 1.7,
                    color: "hsl(var(--muted-foreground))",
                  }}
                >
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom editorial block */}
        <div
          ref={bottomRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
          style={{
            borderTop: "1px solid hsl(var(--border))",
            paddingTop: "3.5rem",
          }}
        >
          {/* Left — editorial heading */}
          <div style={fadeUp(bottomInView, 0)}>
            <div className="mb-5">
              <div className="green-rule" />
            </div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: "clamp(1.5rem, 2.6vw, 2.25rem)",
                letterSpacing: "-0.01em",
                lineHeight: 1.2,
                color: "hsl(var(--foreground))",
              }}
            >
              Financial Inclusion Is the{" "}
              <span
                className="italic"
                style={{ color: "hsl(var(--green))" }}
              >
                Master Vertical
              </span>
            </h3>
          </div>

          {/* Right — editorial body + pull quote */}
          <div style={fadeUp(bottomInView, 160)} className="space-y-6">
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9375rem",
                lineHeight: 1.75,
                color: "hsl(var(--muted-foreground))",
              }}
            >
              Every major impact and return theme in African private credit
              flows through the financial inclusion thesis. We do not need to
              be a generalist to be diversified. We need to be a specialist in
              the right place.
            </p>

            {/* Inline accent stat row */}
            <div
              className="flex flex-col sm:flex-row gap-6 pt-2"
              style={{ borderTop: "1px solid hsl(var(--border))" }}
            >
              {[
                { figure: "Senior Secured", caption: "Position in capital stack" },
                { figure: "USD-denominated", caption: "Currency of facility agreements" },
              ].map((item) => (
                <div key={item.figure} className="flex-1">
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.78rem",
                      letterSpacing: "0.04em",
                      color: "hsl(var(--green))",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.figure}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.78rem",
                      color: "hsl(var(--muted-foreground))",
                      marginTop: "0.25rem",
                    }}
                  >
                    {item.caption}
                  </div>
                </div>
              ))}
            </div>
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
