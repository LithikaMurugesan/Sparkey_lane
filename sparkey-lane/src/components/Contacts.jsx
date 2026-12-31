
import { ArrowUpRight } from "lucide-react";
import { useBusinessSettings } from "../context/useBusinessSettings";

function Contact() {
  const { settings } = useBusinessSettings();

  return (
    <section
      id="contact"
      className="bg-brand-black px-4 py-20 text-brand-white sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="rounded-2xl border border-white/10 bg-brand-dark px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-brand-gold">
            We'd Love to Hear From You
          </p>

          <h2 className="mt-5 font-heading text-3xl sm:text-5xl">
            Let's <span className="text-brand-gold">Connect</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-body text-sm leading-7 text-brand-muted sm:text-base">
            Found something you love? Connect with Sparkey Lane to enquire about
            our jewellery, accessories, prices, and availability.
          </p>

          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-brand-gold px-6 py-3.5 font-body text-sm font-semibold text-brand-black transition hover:bg-brand-soft-gold"
          >
            <span className="text-lg font-semibold" aria-hidden="true">
              @
            </span>
            Contact Us on Instagram
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
