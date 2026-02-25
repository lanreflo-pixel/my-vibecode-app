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
            <div className="w-5 h-5 flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                <circle cx="12" cy="12" r="10" stroke="hsl(var(--gold))" strokeWidth="1" opacity="0.5" />
                <path d="M2 12 C6 8, 18 16, 22 12" stroke="hsl(var(--gold))" strokeWidth="1" fill="none" />
                <path d="M2 12 C6 16, 18 8, 22 12" stroke="hsl(var(--gold))" strokeWidth="1" fill="none" opacity="0.5" />
              </svg>
            </div>
            <div>
              <span
                className="text-foreground tracking-widest"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", fontWeight: 500 }}
              >
                PANGEA
              </span>
              <p
                className="text-muted-foreground"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.58rem", letterSpacing: "0.12em", marginTop: "0.15rem" }}
              >
                © 2026 Pangea Global Investment Fund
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
              href="mailto:charles@investpangea.com"
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
              style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.06em" }}
            >
              charles@investpangea.com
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
