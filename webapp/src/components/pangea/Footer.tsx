import { useNavigate } from "react-router-dom";

const platformLinks = [
  { label: "What We Do", href: "/what-we-do", external: true },
  { label: "Our Approach", href: "/our-approach", external: true },
  { label: "Investment Themes", href: "/investment-thesis", external: true },
  { label: "The Market", href: "/investment-thesis", external: true },
];

const investmentLinks = [
  { label: "PGI Fund", href: "#contact" },
  { label: "Investment Strategy", href: "#strategy" },
  { label: "For Investors", href: "#contact" },
  { label: "Investor Enquiries", href: "#contact" },
];

const investorRelationsLinks = [
  { label: "Invest with Pangea", href: "https://investpangea.com", external: true },
  { label: "Investor Portal", href: "https://investpangea.com", external: true },
  { label: "Fund Documents", href: "https://investpangea.com", external: true },
  { label: "Investor Enquiries", href: "#contact" },
];

const connectLinks = [
  { label: "Contact", href: "#contact" },
  { label: "hello@investpangea.com", href: "mailto:hello@investpangea.com" },
  { label: "LinkedIn", href: "https://linkedin.com", external: true },
];

const linkStyle: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: "0.85rem",
  fontWeight: 400,
  color: "hsl(45 15% 70%)",
  textDecoration: "none",
  display: "block",
  transition: "color 0.2s ease",
  background: "none",
  border: "none",
  cursor: "pointer",
  padding: 0,
  textAlign: "left" as const,
};

const columnHeadStyle: React.CSSProperties = {
  fontFamily: "'Inter', sans-serif",
  fontSize: "0.65rem",
  fontWeight: 600,
  letterSpacing: "0.18em",
  textTransform: "uppercase" as const,
  color: "hsl(45 30% 88%)",
  marginBottom: "1.25rem",
};

export default function Footer() {
  const navigate = useNavigate();

  const handleNav = (href: string, external?: boolean) => {
    if (external) {
      if (href.startsWith("http")) {
        window.open(href, "_blank", "noopener noreferrer");
      } else {
        navigate(href);
      }
      return;
    }
    if (href.startsWith("mailto:")) {
      window.location.href = href;
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const hoverIn = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.color = "hsl(45 30% 95%)";
  };
  const hoverOut = (e: React.MouseEvent<HTMLElement>) => {
    (e.currentTarget as HTMLElement).style.color = "hsl(45 15% 70%)";
  };

  return (
    <footer
      style={{ background: "hsl(var(--hero-bg))" }}
    >
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-8 mb-14">

          {/* Col 1 — Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 500,
                  fontSize: "1.15rem",
                  color: "hsl(45 30% 96%)",
                  letterSpacing: "0.01em",
                }}
              >
                Invest<span style={{ color: "hsl(var(--gold))" }}>Pangea</span>
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.8rem",
                lineHeight: 1.75,
                color: "hsl(45 12% 58%)",
                maxWidth: "220px",
              }}
            >
              An Africa-focused financial inclusion platform deploying structured private capital into the
              institutions building formal financial access across the continent.
            </p>
          </div>

          {/* Col 2 — Platform */}
          <div>
            <p style={columnHeadStyle}>Platform</p>
            <div className="flex flex-col gap-3">
              {platformLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href, link.external)}
                  style={linkStyle}
                  onMouseEnter={hoverIn}
                  onMouseLeave={hoverOut}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3 — Investment Management */}
          <div>
            <p style={columnHeadStyle}>Investment Management</p>
            <div className="flex flex-col gap-3">
              {investmentLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  style={linkStyle}
                  onMouseEnter={hoverIn}
                  onMouseLeave={hoverOut}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 4 — Investor Relations */}
          <div>
            <p style={columnHeadStyle}>Investor Relations</p>
            <div className="flex flex-col gap-3">
              {investorRelationsLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href, link.external)}
                  style={linkStyle}
                  onMouseEnter={hoverIn}
                  onMouseLeave={hoverOut}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 5 — Connect */}
          <div>
            <p style={columnHeadStyle}>Connect</p>
            <div className="flex flex-col gap-3">
              {connectLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.href, link.external)}
                  style={linkStyle}
                  onMouseEnter={hoverIn}
                  onMouseLeave={hoverOut}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "hsl(45 20% 75% / 0.12)", marginBottom: "1.5rem" }} />

        {/* Bottom row — copyright + locations */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.72rem",
              color: "hsl(45 12% 48%)",
              letterSpacing: "0.02em",
            }}
          >
            © 2026 Pangea Global Investments. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.72rem",
              color: "hsl(45 12% 48%)",
              letterSpacing: "0.06em",
            }}
          >
            Toronto · Calgary · Lagos · Accra · Abidjan
          </p>
        </div>

        {/* Legal disclaimer */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.68rem",
            lineHeight: 1.8,
            color: "hsl(45 10% 40%)",
            maxWidth: "900px",
          }}
        >
          This website is for informational purposes only and does not constitute an offer to sell or a
          solicitation of an offer to buy any securities or investment products. Investment in private
          credit involves significant risks, including the risk of loss of principal. Past performance is
          not indicative of future results. Nothing on this website should be construed as investment,
          legal, tax, or regulatory advice. Prospective investors should conduct their own due diligence
          and consult independent professional advisors.
        </p>

        {/* Download links */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "1rem" }}>
          <a
            href="/api/download/zip"
            style={{
              display: "inline-block",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.68rem",
              color: "hsl(43 52% 55%)",
              textDecoration: "none",
              border: "1px solid hsl(43 40% 35%)",
              padding: "0.28rem 0.7rem",
              borderRadius: "4px",
              transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "hsl(43 62% 65%)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "hsl(43 50% 50%)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "hsl(43 52% 55%)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "hsl(43 40% 35%)";
            }}
          >
            ↓ Download ZIP
          </a>
          <a
            href="/api/download/html-export"
            download="pangea-global-website.html"
            style={{
              display: "inline-block",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.68rem",
              color: "hsl(45 15% 50%)",
              textDecoration: "none",
              border: "1px solid hsl(45 15% 30%)",
              padding: "0.28rem 0.7rem",
              borderRadius: "4px",
              transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "hsl(45 30% 70%)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "hsl(45 30% 45%)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "hsl(45 15% 50%)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "hsl(45 15% 30%)";
            }}
          >
            Download HTML
          </a>
        </div>
      </div>
    </footer>
  );
}
