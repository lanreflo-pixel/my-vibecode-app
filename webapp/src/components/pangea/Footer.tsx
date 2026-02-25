const navLinks = [
  { label: "Thesis", href: "#thesis" },
  { label: "Approach", href: "#approach" },
  { label: "Strategy", href: "#strategy" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative"
      style={{ background: "hsl(var(--card))", borderTop: "1px solid hsl(var(--border))" }}
    >
      {/* Green top accent bar */}
      <div
        style={{
          height: "3px",
          background: "hsl(var(--primary))",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        {/* Main footer row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 mb-10">

          {/* Left — logo + company name */}
          <div className="flex items-center gap-4">
            <img
              src="/pgi-logo.png"
              alt="PGI"
              className="w-14 h-14 object-contain flex-shrink-0"
            />
            <div>
              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 500,
                  fontSize: "1rem",
                  letterSpacing: "0.01em",
                  color: "hsl(var(--foreground))",
                  marginBottom: "0.2rem",
                }}
              >
                Pangea Global Investments
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.68rem",
                  letterSpacing: "0.04em",
                  color: "hsl(var(--muted-foreground))",
                  marginBottom: "0.1rem",
                }}
              >
                © 2026 Pangea Global Investments Inc.
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.65rem",
                  letterSpacing: "0.06em",
                  color: "hsl(var(--muted-foreground))",
                  opacity: 0.65,
                }}
              >
                Toronto · Nairobi · Lagos
              </p>
            </div>
          </div>

          {/* Center — nav links */}
          <nav className="flex flex-wrap gap-6 md:gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="nav-link"
                style={{ color: "hsl(var(--muted-foreground))" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "hsl(var(--foreground))";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color =
                    "hsl(var(--muted-foreground))";
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right — email links */}
          <div className="flex flex-col gap-2.5">
            <a
              href="mailto:partners@investpangea.com"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.78rem",
                color: "hsl(var(--muted-foreground))",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "hsl(var(--primary))";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "hsl(var(--muted-foreground))";
              }}
            >
              partners@investpangea.com
            </a>
            <a
              href="mailto:charles@pgi.fund"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.78rem",
                color: "hsl(var(--muted-foreground))",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "hsl(var(--primary))";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "hsl(var(--muted-foreground))";
              }}
            >
              charles@pgi.fund
            </a>
            <a
              href="https://pgi.fund"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.78rem",
                color: "hsl(var(--muted-foreground))",
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "hsl(var(--primary))";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "hsl(var(--muted-foreground))";
              }}
            >
              pgi.fund
            </a>
          </div>
        </div>

        {/* Divider */}
        <div
          className="mb-8"
          style={{ height: "1px", background: "hsl(var(--border))" }}
        />

        {/* Legal disclaimer */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.7rem",
            lineHeight: 1.85,
            letterSpacing: "0.01em",
            color: "hsl(var(--muted-foreground))",
            opacity: 0.65,
            maxWidth: "860px",
          }}
        >
          This website is for informational purposes only and is directed solely at institutional
          investors, accredited investors, and qualified purchasers. Nothing on this website
          constitutes an offer to sell or a solicitation of an offer to purchase any securities
          or investment products. PGI Fund has not been registered with any securities regulatory
          authority. Investments in private credit funds involve significant risks, including
          illiquidity, loss of principal, and limited regulatory protections. Target returns are
          illustrative and not guaranteed.
        </p>
      </div>
    </footer>
  );
}
