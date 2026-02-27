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
];

const offices = [
  {
    city: "Toronto, ON",
    address: "576 Front Street West",
    cityLine: "Toronto, ON  M5V 0P8",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=576+Front+Street+West+Toronto+ON+M5V+0P8",
    mapEmbed: "https://maps.googleapis.com/maps/api/staticmap?center=576+Front+Street+West,Toronto,ON,M5V+0P8&zoom=15&size=400x200&markers=color:red%7C576+Front+Street+West,Toronto,ON&key=AIzaSyD-placeholder",
    mapsSearch: "576 Front Street West, Toronto, ON M5V 0P8",
  },
  {
    city: "Calgary, AB",
    address: "Suite 1900, 350 7th Avenue SW",
    cityLine: "Calgary, AB  T2P 3N9",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=350+7th+Avenue+SW+Calgary+AB+T2P+3N9",
    mapsSearch: "350 7th Avenue SW, Calgary, AB T2P 3N9",
  },
  {
    city: "Lagos, Nigeria",
    address: "Office 7, Black Pearl Tower (Tower A)",
    cityLine: "Eko Pearl Towers, Eko Atlantic City, Victoria Island, Lagos",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Eko+Pearl+Towers+Eko+Atlantic+City+Victoria+Island+Lagos",
    mapsSearch: "Eko Pearl Towers, Eko Atlantic City, Victoria Island, Lagos",
  },
];

const inputBase: React.CSSProperties = {
  display: "block",
  width: "100%",
  padding: "0.7rem 0.875rem",
  fontFamily: "'Inter', sans-serif",
  fontSize: "0.875rem",
  lineHeight: 1.5,
  color: "hsl(var(--foreground))",
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "0.375rem",
  outline: "none",
  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
};

const labelBase: React.CSSProperties = {
  display: "block",
  fontFamily: "'Inter', sans-serif",
  fontSize: "0.72rem",
  fontWeight: 600,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "hsl(var(--muted-foreground))",
  marginBottom: "0.5rem",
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
    transform: show ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.8s ease ${delayMs}ms, transform 0.8s ease ${delayMs}ms`,
  });

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "hsl(var(--primary))";
    e.currentTarget.style.boxShadow = "0 0 0 3px hsl(var(--primary) / 0.1)";
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "hsl(var(--border))";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "hsl(var(--surface))" }}
    >
      {/* Top border */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: "1px", background: "hsl(var(--border))" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left column — info */}
          <div ref={leftRef as React.RefObject<HTMLDivElement>}>

            <div style={fadeUp(leftInView, 0)} className="mb-5">
              <span className="label-overline">05 — Contact</span>
            </div>

            <div style={fadeUp(leftInView, 80)} className="mb-7">
              <div className="green-rule" />
            </div>

            <h2
              style={{
                ...fadeUp(leftInView, 160),
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
                color: "hsl(var(--foreground))",
              }}
              className="mb-6"
            >
              Begin a Conversation
            </h2>

            <p
              style={{
                ...fadeUp(leftInView, 260),
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.9rem",
                lineHeight: 1.85,
                color: "hsl(var(--muted-foreground))",
              }}
              className="mb-10 max-w-sm"
            >
              Pangea Global Investments Inc. is open to institutional investors, family offices,
              and accredited investors. We welcome inquiries from prospective LPs, DFI partners,
              and aligned co-investors.
            </p>

            {/* Contact lines */}
            <div style={fadeUp(leftInView, 380)} className="space-y-3 mb-12">
              {contactLines.map((line) => (
                <div
                  key={line.label}
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "0.75rem",
                    padding: "0.6rem 0",
                    borderBottom: "1px solid hsl(var(--border))",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "hsl(var(--muted-foreground))",
                      minWidth: "9rem",
                      flexShrink: 0,
                    }}
                  >
                    {line.label}
                  </span>
                  <a
                    href={line.href}
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.875rem",
                      color: "hsl(var(--foreground))",
                      textDecoration: "none",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = "hsl(var(--primary))";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = "hsl(var(--foreground))";
                    }}
                  >
                    {line.value}
                  </a>
                </div>
              ))}
            </div>

            {/* Phone */}
            <div style={fadeUp(leftInView, 440)} className="mb-12">
              <div style={{
                display: "flex",
                alignItems: "baseline",
                gap: "0.75rem",
                padding: "0.6rem 0",
                borderBottom: "1px solid hsl(var(--border))",
              }}>
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "hsl(var(--muted-foreground))",
                  minWidth: "9rem",
                  flexShrink: 0,
                }}>Phone</span>
                <a href="tel:+15875868028" style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.875rem",
                  color: "hsl(var(--foreground))",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "hsl(var(--primary))"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "hsl(var(--foreground))"; }}
                >+1 (587) 586 8028</a>
              </div>
            </div>

            {/* Offices */}
            <div style={fadeUp(leftInView, 500)}>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.65rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "hsl(var(--muted-foreground))",
                marginBottom: "1rem",
              }}>Our Offices</p>
              <div className="flex flex-col gap-4">
                {offices.map((office) => (
                  <a
                    key={office.city}
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      style={{
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "6px",
                        overflow: "hidden",
                        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "hsl(var(--primary) / 0.5)";
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 12px hsl(var(--primary) / 0.08)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = "hsl(var(--border))";
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                      }}
                    >
                      {/* Map thumbnail via OpenStreetMap iframe */}
                      <div style={{ width: "100%", height: "120px", background: "hsl(var(--surface))", overflow: "hidden", position: "relative" }}>
                        <iframe
                          title={office.city}
                          src={`https://maps.google.com/maps?q=${encodeURIComponent(office.mapsSearch)}&output=embed&z=15`}
                          style={{ width: "100%", height: "200px", border: "none", marginTop: "-40px", pointerEvents: "none" }}
                          loading="lazy"
                        />
                        {/* Overlay to block iframe interaction and make whole card clickable */}
                        <div style={{ position: "absolute", inset: 0 }} />
                      </div>
                      {/* Address text */}
                      <div style={{ padding: "0.75rem 1rem", background: "hsl(var(--card))" }}>
                        <p style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.72rem",
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          color: "hsl(var(--primary))",
                          marginBottom: "0.2rem",
                        }}>{office.city}</p>
                        <p style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.8rem",
                          color: "hsl(var(--foreground))",
                          lineHeight: 1.5,
                        }}>{office.address}</p>
                        <p style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.75rem",
                          color: "hsl(var(--muted-foreground))",
                          lineHeight: 1.5,
                        }}>{office.cityLine}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — form */}
          <div
            ref={rightRef as React.RefObject<HTMLDivElement>}
            style={fadeUp(rightInView, 180)}
          >
            {submitted ? (
              <div
                style={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderTop: "3px solid hsl(var(--primary))",
                  borderRadius: "0.5rem",
                  padding: "3rem 2.5rem",
                  minHeight: "380px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div className="green-rule mb-6" />
                <p
                  className="pull-quote"
                  style={{
                    fontSize: "2rem",
                    lineHeight: 1.2,
                    color: "hsl(var(--foreground))",
                    marginBottom: "0.75rem",
                  }}
                >
                  Thank you.
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.875rem",
                    color: "hsl(var(--muted-foreground))",
                  }}
                >
                  We will be in touch shortly.
                </p>
              </div>
            ) : (
              <div
                style={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                  padding: "2.5rem",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 400,
                    fontSize: "1.35rem",
                    color: "hsl(var(--foreground))",
                    marginBottom: "1.75rem",
                    paddingBottom: "1.25rem",
                    borderBottom: "1px solid hsl(var(--border))",
                  }}
                >
                  Investor Inquiry
                </h3>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                  {/* Name */}
                  <div>
                    <label style={labelBase}>Full Name</label>
                    <input
                      {...register("name")}
                      type="text"
                      placeholder="Your full name"
                      style={inputBase}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                    {errors.name ? (
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.75rem",
                          color: "hsl(0 84% 60%)",
                          marginTop: "0.35rem",
                        }}
                      >
                        {errors.name.message}
                      </p>
                    ) : null}
                  </div>

                  {/* Organization */}
                  <div>
                    <label style={labelBase}>Organization</label>
                    <input
                      {...register("organization")}
                      type="text"
                      placeholder="Firm or institution"
                      style={inputBase}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                    {errors.organization ? (
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.75rem",
                          color: "hsl(0 84% 60%)",
                          marginTop: "0.35rem",
                        }}
                      >
                        {errors.organization.message}
                      </p>
                    ) : null}
                  </div>

                  {/* Email */}
                  <div>
                    <label style={labelBase}>Email Address</label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="your@email.com"
                      style={inputBase}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                    {errors.email ? (
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.75rem",
                          color: "hsl(0 84% 60%)",
                          marginTop: "0.35rem",
                        }}
                      >
                        {errors.email.message}
                      </p>
                    ) : null}
                  </div>

                  {/* Message */}
                  <div>
                    <label style={labelBase}>Message</label>
                    <textarea
                      {...register("message")}
                      rows={4}
                      placeholder="Tell us about your interest or inquiry..."
                      style={{
                        ...inputBase,
                        resize: "none",
                        paddingTop: "0.75rem",
                      }}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                    {errors.message ? (
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "0.75rem",
                          color: "hsl(0 84% 60%)",
                          marginTop: "0.35rem",
                        }}
                      >
                        {errors.message.message}
                      </p>
                    ) : null}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      width: "100%",
                      padding: "0.875rem 1.5rem",
                      background: isSubmitting
                        ? "hsl(var(--primary) / 0.7)"
                        : "hsl(var(--primary))",
                      color: "hsl(var(--primary-foreground))",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      border: "none",
                      borderRadius: "0.375rem",
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                      transition: "background 0.2s ease, transform 0.1s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (!isSubmitting) {
                        (e.currentTarget as HTMLButtonElement).style.background =
                          "hsl(var(--navy-deep))";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSubmitting) {
                        (e.currentTarget as HTMLButtonElement).style.background =
                          "hsl(var(--primary))";
                      }
                    }}
                  >
                    {isSubmitting ? "Sending..." : "Submit Inquiry"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
