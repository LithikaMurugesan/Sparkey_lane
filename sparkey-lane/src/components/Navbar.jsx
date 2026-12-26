
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setIsMenuOpen(false);

  const homeLink = (section) => {
    return location.pathname === "/" ? `#${section}` : `/#${section}`;
  };

  const navLinks = [
    { label: "Home", href: homeLink("home") },
    { label: "Products", href: homeLink("products") },
    { label: "Collections", href: homeLink("collections") },
    { label: "About", href: homeLink("about") },
    { label: "Contact", href: homeLink("contact") },
  ];

  return (
    <nav className="border-b border-brand-gold/30 bg-brand-black text-brand-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" onClick={closeMenu} aria-label="Sparkey Lane home">
          <img
            src="/sparkey-lane-logo.png"
            alt="Sparkey Lane"
            className="h-12 w-auto"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-brand-gold"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="text-2xl text-brand-gold md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Links */}
      {isMenuOpen && (
        <div className="border-t border-brand-gold/20 bg-brand-dark px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="transition-colors hover:text-brand-gold"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
