const About = () => {
  return (
    <section id="about" className="bg-brand-dark text-brand-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* About Content */}
        <div>
          <p className="font-body text-brand-gold text-sm tracking-wider mb-3">
            OUR STORY
          </p>

          <h2 className="font-heading text-3xl md:text-4xl text-brand-gold mb-6">
            Made with Care, Created for You
          </h2>

          <p className="font-body text-brand-muted text-sm md:text-base leading-7 mb-4">
            Sparkey Lane is a handmade accessories brand creating beautiful
            pieces for everyday style, special occasions, and personal
            expression.
          </p>

          <p className="font-body text-brand-muted text-sm md:text-base leading-7">
            From delicate chains and colourful bracelets to earrings,
            scrunchies, and custom designs, each piece is chosen or created
            with care to add a little sparkle to your style.
          </p>
        </div>

        {/* Brand Highlights */}
        <div className="grid grid-cols-2 gap-5">

          <div className="bg-brand-black rounded-xl p-6 text-center">
            <h3 className="font-heading text-2xl text-brand-gold">
              Handmade
            </h3>

            <p className="font-body text-brand-muted text-sm mt-2">
              Crafted with care and attention to detail.
            </p>
          </div>

          <div className="bg-brand-black rounded-xl p-6 text-center">
            <h3 className="font-heading text-2xl text-brand-gold">
              Custom
            </h3>

            <p className="font-body text-brand-muted text-sm mt-2">
              Designs made to match your style.
            </p>
          </div>

          <div className="bg-brand-black rounded-xl p-6 text-center">
            <h3 className="font-heading text-2xl text-brand-gold">
              For Everyone
            </h3>

            <p className="font-body text-brand-muted text-sm mt-2">
              Accessories for women, men, and kids.
            </p>
          </div>

          <div className="bg-brand-black rounded-xl p-6 text-center">
            <h3 className="font-heading text-2xl text-brand-gold">
              Wholesale
            </h3>

            <p className="font-body text-brand-muted text-sm mt-2">
              Options available for bulk orders.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;