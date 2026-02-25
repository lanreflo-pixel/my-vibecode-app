import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useInView } from "@/hooks/useInView";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  organization: z.string().min(1, "Organization is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(10, "Please provide a message of at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

const contactLines = [
  { label: "Investor Relations", value: "partners@investpangea.com", href: "mailto:partners@investpangea.com" },
  { label: "General", value: "info@pgi.fund", href: "mailto:info@pgi.fund" },
  { label: "Managing Partner", value: "charles@pgi.fund", href: "mailto:charles@pgi.fund" },
];

const fieldStyle = {
  background: "transparent",
  border: "none",
  borderBottom: "1px solid hsl(var(--border))",
  borderRadius: 0,
  fontFamily: "'DM Mono', monospace",
  fontSize: "0.8rem",
  letterSpacing: "0.04em",
  color: "hsl(var(--foreground))",
  padding: "0.6rem 0",
  width: "100%",
  outline: "none",
  transition: "border-color 0.2s ease",
};

const labelStyle: React.CSSProperties = {
  fontFamily: "'DM Mono', monospace",
  fontSize: "0.6rem",
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "hsl(var(--muted-foreground))",
  display: "block",
  marginBottom: "0.4rem",
};

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [leftRef, leftInView] = useInView(0.1);
  const [rightRef, rightInView] = useInView(0.1);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
  };

  const fadeUp = (show: boolean, delayMs = 0) => ({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 0.9s ease ${delayMs}ms, transform 0.9s ease ${delayMs}ms`,
  });

  return (
    <section
      id="contact"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "hsl(var(--deep))" }}
    >
      {/* Top rule */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.5), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left — info */}
          <div ref={leftRef as React.RefObject<HTMLDivElement>}>
            <div style={fadeUp(leftInView, 0)} className="mb-6">
              <span className="label-mono">05 — Contact</span>
            </div>
            <div style={fadeUp(leftInView, 80)}>
              <div className="gold-rule mb-6" />
            </div>
            <h2
              style={{
                ...fadeUp(leftInView, 160),
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 400,
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
              }}
              className="text-foreground mb-6"
            >
              Begin a Conversation
            </h2>

            <p
              style={{
                ...fadeUp(leftInView, 260),
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.78rem",
                letterSpacing: "0.02em",
                lineHeight: 1.8,
              }}
              className="text-muted-foreground mb-8 max-w-sm"
            >
              Pangea Global Investments Inc. is open to institutional investors, family offices,
              and accredited investors. We welcome inquiries from prospective LPs, DFI partners,
              and aligned co-investors.
            </p>

            {/* Managing Partner card */}
            <div
              style={{
                ...fadeUp(leftInView, 320),
                borderLeft: "2px solid hsl(var(--gold) / 0.5)",
                paddingLeft: "1rem",
                marginBottom: "2rem",
              }}
            >
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", fontWeight: 500 }} className="text-foreground">
                Charles 'F. Sanda
              </p>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.12em" }} className="text-primary mt-0.5">
                MANAGING PARTNER · PGI FUND I
              </p>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.05em", marginTop: "0.5rem" }} className="text-muted-foreground">
                1609-576 Front Street West<br />Toronto, Ontario, M5V 0P8
              </p>
            </div>

            <div style={fadeUp(leftInView, 380)} className="space-y-4">
              {contactLines.map((line) => (
                <div key={line.label} className="flex items-start gap-3">
                  <span
                    className="text-primary flex-shrink-0 mt-px"
                    style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.8rem" }}
                  >
                    —
                  </span>
                  <div>
                    <span
                      className="text-muted-foreground"
                      style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.15em" }}
                    >
                      {line.label}:{" "}
                    </span>
                    <a
                      href={line.href}
                      className="text-foreground hover:text-primary transition-colors duration-200"
                      style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", letterSpacing: "0.04em" }}
                    >
                      {line.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div ref={rightRef as React.RefObject<HTMLDivElement>} style={fadeUp(rightInView, 200)}>
            {submitted ? (
              <div
                className="flex flex-col items-start justify-center h-full min-h-[380px] border border-primary/30 bg-primary/5 px-10 py-12"
              >
                <div className="gold-rule mb-6" />
                <p
                  className="text-foreground"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 400,
                    fontStyle: "italic",
                    fontSize: "1.8rem",
                    lineHeight: 1.3,
                  }}
                >
                  Thank you.
                </p>
                <p
                  className="text-muted-foreground mt-3"
                  style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.72rem", letterSpacing: "0.08em" }}
                >
                  We will be in touch.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>
                {/* Name */}
                <div>
                  <label style={labelStyle}>Name</label>
                  <input
                    {...register("name")}
                    type="text"
                    placeholder="Your full name"
                    style={fieldStyle}
                    onFocus={(e) => {
                      e.currentTarget.style.borderBottomColor = "hsl(var(--gold))";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderBottomColor = "hsl(var(--border))";
                    }}
                  />
                  {errors.name ? (
                    <p
                      className="text-destructive mt-1"
                      style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.05em" }}
                    >
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                {/* Organization */}
                <div>
                  <label style={labelStyle}>Organization</label>
                  <input
                    {...register("organization")}
                    type="text"
                    placeholder="Firm or institution"
                    style={fieldStyle}
                    onFocus={(e) => {
                      e.currentTarget.style.borderBottomColor = "hsl(var(--gold))";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderBottomColor = "hsl(var(--border))";
                    }}
                  />
                  {errors.organization ? (
                    <p
                      className="text-destructive mt-1"
                      style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.05em" }}
                    >
                      {errors.organization.message}
                    </p>
                  ) : null}
                </div>

                {/* Email */}
                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="your@email.com"
                    style={fieldStyle}
                    onFocus={(e) => {
                      e.currentTarget.style.borderBottomColor = "hsl(var(--gold))";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderBottomColor = "hsl(var(--border))";
                    }}
                  />
                  {errors.email ? (
                    <p
                      className="text-destructive mt-1"
                      style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.05em" }}
                    >
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>

                {/* Message */}
                <div>
                  <label style={labelStyle}>Message</label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder="Tell us about your interest or inquiry..."
                    style={{
                      ...fieldStyle,
                      borderBottom: "1px solid hsl(var(--border))",
                      resize: "none",
                      paddingTop: "0.5rem",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderBottomColor = "hsl(var(--gold))";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderBottomColor = "hsl(var(--border))";
                    }}
                  />
                  {errors.message ? (
                    <p
                      className="text-destructive mt-1"
                      style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.05em" }}
                    >
                      {errors.message.message}
                    </p>
                  ) : null}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground py-4 uppercase tracking-widest text-xs hover:bg-accent transition-colors duration-300 disabled:opacity-60"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
