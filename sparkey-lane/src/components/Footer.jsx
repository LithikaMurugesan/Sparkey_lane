
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useBusinessSettings } from "../context/useBusinessSettings";

function Footer() {
  const { settings } = useBusinessSettings();

  return (
    <footer className="border-t border-white/10 bg-brand-black px-4 py-10 text-brand-white sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              to="/#home"
              className="font-heading text-2xl tracking-wide"
            >
              SPARKEY <span className="text-brand-gold">LANE</span>
            </Link>

            <p className="mt-3 max-w-sm font-body text-sm leading-6 text-brand-muted">
              Little details, beautiful designs, and accessories that make
              every day feel special.
            </p>
          </div>

          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-brand-gold">
              Quick Links
            </p>

            <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-3 font-body text-sm text-brand-muted">
              <Link
                to="/#home"
                className="transition hover:text-brand-gold"
              >
                Home
              </Link>

              <Link
                to="/#products"
                className="transition hover:text-brand-gold"
              >
                Products
              </Link>

              <Link
                to="/#about"
                className="transition hover:text-brand-gold"
              >
                About
              </Link>

              <Link
                to="/#contact"
                className="transition hover:text-brand-gold"
              >
                Contact
              </Link>
            </nav>

            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-body text-sm text-brand-gold transition hover:text-brand-soft-gold"
            >
              Follow us on Instagram
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-center font-body text-xs text-brand-muted sm:text-left">
          © {new Date().getFullYear()} Sparkey Lane. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
