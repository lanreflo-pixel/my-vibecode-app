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
    <footer className="relative bg-background">
      {/* Top gold rule */}
      <div
        style={{
          height: "1px",
          background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.4), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* Main footer row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          {/* Left — logo + copyright */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 flex-shrink-0">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <circle cx="16" cy="16" r="13" stroke="hsl(var(--gold))" strokeWidth="1.2" />
                <ellipse cx="16" cy="16" rx="7" ry="13" stroke="hsl(var(--gold))" strokeWidth="0.8" opacity="0.6" />
                <line x1="3" y1="16" x2="29" y2="16" stroke="hsl(var(--gold))" strokeWidth="0.8" opacity="0.4" />
                <path d="M5 10 Q16 12 27 10" stroke="hsl(var(--gold))" strokeWidth="0.8" opacity="0.3" fill="none" />
                <path d="M5 22 Q16 20 27 22" stroke="hsl(var(--gold))" strokeWidth="0.8" opacity="0.3" fill="none" />
              </svg>
            </div>
            <div>
              <span
                className="text-foreground tracking-widest"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", fontWeight: 500 }}
              >
                PGI
              </span>
              <p
                className="text-muted-foreground"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.55rem", letterSpacing: "0.1em", marginTop: "0.15rem" }}
              >
                © 2026 Pangea Global Investments Inc.
              </p>
              <p
                className="text-muted-foreground"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.52rem", letterSpacing: "0.06em", marginTop: "0.1rem", opacity: 0.6 }}
              >
                Toronto · Nairobi · Lagos
              </p>
            </div>
          </div>

          {/* Center — nav links */}
          <nav className="flex flex-wrap gap-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="nav-link text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right — email links */}
          <div className="flex flex-col gap-2">
            <a
              href="mailto:partners@investpangea.com"
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.06em" }}
            >
              partners@investpangea.com
            </a>
            <a
              href="mailto:charles@pgi.fund"
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.06em" }}
            >
              charles@pgi.fund
            </a>
            <a
              href="https://pgi.fund"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.06em" }}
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
          className="text-muted-foreground leading-relaxed"
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.04em",
            lineHeight: 1.8,
            maxWidth: "900px",
            opacity: 0.55,
          }}
        >
          This website is for informational purposes only and is directed solely at institutional investors,
          accredited investors, and qualified purchasers. Nothing on this website constitutes an offer to sell
          or a solicitation of an offer to purchase any securities or investment products. PGI Fund has not been
          registered with any securities regulatory authority. Investments in private credit funds involve
          significant risks, including illiquidity, loss of principal, and limited regulatory protections.
          Target returns are illustrative and not guaranteed.
        </p>
      </div>
    </footer>
  );
}
