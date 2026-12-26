import { HandHeart, Palette, Heart, Package } from "lucide-react";

const WhyChooseUs = () => {
  return (
    <section className="bg-brand-black text-brand-white py-16 px-6">
      <h2 className="font-heading text-3xl md:text-4xl text-center text-brand-gold">
        Why Choose Sparkey Lane?
      </h2>

      <p className="font-body text-brand-muted text-sm md:text-base max-w-2xl mx-auto text-center mt-4">
        Thoughtfully handmade accessories with a personal touch, made to match
        your style.
      </p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Handmade */}
        <div className="bg-brand-dark rounded-xl p-6 text-center">
          <HandHeart className="w-8 h-8 text-brand-gold mx-auto mb-4" />

          <h3 className="font-heading text-xl text-brand-gold">
            Handmade
          </h3>

          <p className="font-body text-brand-muted text-sm mt-2">
            Carefully handmade with attention to detail.
          </p>
        </div>

        {/* Custom Designs */}
        <div className="bg-brand-dark rounded-xl p-6 text-center">
          <Palette className="w-8 h-8 text-brand-gold mx-auto mb-4" />

          <h3 className="font-heading text-xl text-brand-gold">
            Custom Designs
          </h3>

          <p className="font-body text-brand-muted text-sm mt-2">
            Choose colours and designs that match your style.
          </p>
        </div>

        {/* Personal Touch */}
        <div className="bg-brand-dark rounded-xl p-6 text-center">
          <Heart className="w-8 h-8 text-brand-gold mx-auto mb-4" />

          <h3 className="font-heading text-xl text-brand-gold">
            Personal Touch
          </h3>

          <p className="font-body text-brand-muted text-sm mt-2">
            Every order is prepared with care and attention.
          </p>
        </div>

        {/* Wholesale */}
        <div className="bg-brand-dark rounded-xl p-6 text-center">
          <Package className="w-8 h-8 text-brand-gold mx-auto mb-4" />

          <h3 className="font-heading text-xl text-brand-gold">
            Wholesale
          </h3>

          <p className="font-body text-brand-muted text-sm mt-2">
            Wholesale options are available for bulk orders.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;