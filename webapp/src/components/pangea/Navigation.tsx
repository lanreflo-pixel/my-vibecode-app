import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { label: "What We Do", href: "/what-we-do", external: true },
  { label: "Thesis", href: "/investment-thesis", external: true },
  { label: "Approach", href: "/our-approach", external: true },
  { label: "Strategy", href: "#strategy" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNav = (href: string, external?: boolean) => {
    setOpen(false);
    if (external) {
      navigate(href);
      return;
    }
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-12px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? "bg-white shadow-sm border-b border-border"
            : "bg-white/80 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-18 flex items-center justify-between" style={{ height: "72px" }}>

          {/* Logo */}
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 group flex-shrink-0"
          >
            <img
              src="/pgi-logo.png"
              alt="PGI — Pangea Global Investments"
              className="w-[52px] h-[52px] object-contain"
            />
            <div className="flex flex-col items-start leading-tight">
              <span
                className="text-sm font-semibold tracking-wide text-foreground group-hover:text-primary transition-colors duration-300"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Pangea Global
              </span>
              <span
                className="text-xs tracking-widest uppercase text-muted-foreground"
                style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.6rem", letterSpacing: "0.16em" }}
              >
                Investments
              </span>
            </div>
          </button>

          {/* Desktop Nav — centered */}
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNav(item.href, item.external)}
                className="nav-link text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right — Inquire CTA */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => handleNav("#contact")}
              className="px-5 py-2.5 bg-primary text-primary-foreground text-xs font-semibold tracking-widest uppercase hover:bg-[hsl(226_55%_26%)] transition-colors duration-250 rounded-sm"
              style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "0.12em" }}
            >
              Inquire
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-foreground hover:text-primary transition-colors p-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu — clean white overlay */}
      <div
        className={`fixed inset-0 z-40 bg-white flex flex-col md:hidden transition-all duration-350 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ transition: "opacity 0.3s ease" }}
      >
        {/* Mobile header row */}
        <div className="flex items-center justify-between px-6 border-b border-border" style={{ height: "72px" }}>
          <div className="flex items-center gap-3">
            <img src="/pgi-logo.png" alt="PGI" className="w-[44px] h-[44px] object-contain" />
            <span
              className="text-sm font-semibold text-foreground tracking-wide"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Pangea Global
            </span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="text-foreground hover:text-primary transition-colors p-2"
          >
            <X size={22} />
          </button>
        </div>

        {/* Nav links */}
        <div className="flex flex-col px-8 pt-12 gap-2 flex-1">
          {navItems.map((item, i) => (
            <button
              key={item.label}
              onClick={() => handleNav(item.href, item.external)}
              className="text-left py-4 border-b border-border text-foreground hover:text-primary transition-colors duration-200"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.5rem",
                fontWeight: 400,
                transitionDelay: open ? `${i * 50 + 100}ms` : "0ms",
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0)" : "translateY(8px)",
                transition: `opacity 0.3s ease ${i * 50 + 100}ms, transform 0.3s ease ${i * 50 + 100}ms, color 0.2s`,
              }}
            >
              {item.label}
            </button>
          ))}

          <button
            onClick={() => handleNav("#contact")}
            className="mt-8 px-6 py-4 bg-primary text-primary-foreground text-xs font-semibold tracking-widest uppercase text-center rounded-sm"
            style={{
              fontFamily: "'Inter', sans-serif",
              letterSpacing: "0.14em",
              opacity: open ? 1 : 0,
              transition: `opacity 0.3s ease ${navItems.length * 50 + 150}ms`,
            }}
          >
            Inquire
          </button>
        </div>

        {/* Footer label */}
        <div className="px-8 pb-10">
          <p
            className="text-muted-foreground"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.68rem", letterSpacing: "0.14em", textTransform: "uppercase" }}
          >
            Toronto · Nairobi · Lagos
          </p>
        </div>
      </div>
    </>
  );
}
