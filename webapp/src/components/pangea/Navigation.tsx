import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Thesis", href: "#thesis" },
  { label: "Approach", href: "#approach" },
  { label: "Strategy", href: "#strategy" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-16px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 group"
          >
            <div className="w-7 h-7">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                {/* Globe circle */}
                <circle cx="16" cy="16" r="13" stroke="hsl(var(--gold))" strokeWidth="1.2" />
                {/* Latitude lines */}
                <ellipse cx="16" cy="16" rx="7" ry="13" stroke="hsl(var(--gold))" strokeWidth="0.8" opacity="0.6" />
                <line x1="3" y1="16" x2="29" y2="16" stroke="hsl(var(--gold))" strokeWidth="0.8" opacity="0.4" />
                <path d="M5 10 Q16 12 27 10" stroke="hsl(var(--gold))" strokeWidth="0.8" opacity="0.3" fill="none" />
                <path d="M5 22 Q16 20 27 22" stroke="hsl(var(--gold))" strokeWidth="0.8" opacity="0.3" fill="none" />
              </svg>
            </div>
            <span
              className="text-lg font-medium tracking-widest text-foreground group-hover:text-primary transition-colors duration-300"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              PGI
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item.href)}
                className="nav-link text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav("#contact")}
              className="ml-4 px-5 py-2 border border-primary text-primary text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Inquire
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-background/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {navItems.map((item, i) => (
          <button
            key={item.label}
            onClick={() => handleNav(item.href)}
            className="text-3xl font-light tracking-widest text-foreground hover:text-primary transition-colors duration-200"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              transitionDelay: open ? `${i * 60}ms` : "0ms",
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(12px)",
              transition: `opacity 0.3s ease ${i * 60}ms, transform 0.3s ease ${i * 60}ms, color 0.2s`,
            }}
          >
            {item.label}
          </button>
        ))}
        <button
          onClick={() => handleNav("#contact")}
          className="mt-4 px-8 py-3 border border-primary text-primary text-xs tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          Inquire
        </button>
      </div>
    </>
  );
}
