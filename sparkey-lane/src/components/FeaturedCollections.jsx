
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";


const collections = [
  {
    name: "Chains",
    slug: "chains",
    image: "/chain.png",
    description: "Invisible, Korean, stainless and more.",
  },
  {
    name: "Earrings",
    slug: "earrings",
    image: "/stud1.png",
    description: "Studs, jhumkas and more.",
  },
  {
    name: "Bangles",
    slug: "bangles",
    image: "/bangles.png",
    description: "Handmade, colourful and custom designs.",
  },
  {
    name: "Bracelets",
    slug: "bracelets",
    image: "/product-bracelets.jpg",
    description: "Colourful bracelets for everyday wear and gifting.",
  },
  {
    name: "Hair Accessories",
    slug: "hair-accessories",
    image: "/product-clips.jpg",
    description: "Explore stylish hair clips and accessories.",
  },
  {
    name: "Anklets",
    slug: "anklets",
    image: "/anklet.jpg",
    description: "Elegant anklets for everyday and special occasions.",
  },
  {
    name: "Scrunchies",
    slug: "scrunchies",
    image: "/sch.png",
    description: "Soft and stylish scrunchies in different colours.",
  },
  {
    name: "Custom Accessories",
    slug: "custom-accessories",
    image: "/custome.jpg",
    description: "Custom colours, designs and accessories made just for you.",
  },
];

const FeaturedCollections = () => {
  return (
    <section
      id="collections"
      className="bg-brand-dark px-6 py-16 text-brand-white md:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-heading text-3xl text-brand-gold md:text-4xl">
          Featured Collections
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-center font-body text-sm text-brand-muted md:text-base">
          Explore our handmade accessories, from delicate chains and earrings
          to beautiful anklets, bangles, and custom designs.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.slug}
              to={`/collections/${collection.slug}`}
              className="group overflow-hidden rounded-xl border border-white/10 bg-brand-black transition duration-300 hover:-translate-y-1 hover:border-brand-gold/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold"
              aria-label={`Explore ${collection.name} collection`}
            >
              <div className="relative overflow-hidden">
                <img
                  src={collection.image}
                  alt={`Sparkey Lane ${collection.name}`}
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand-black/80 text-brand-gold transition group-hover:bg-brand-gold group-hover:text-brand-black">
                  <ArrowUpRight size={20} />
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-heading text-2xl text-brand-gold">
                  {collection.name}
                </h3>

                <p className="mt-2 font-body text-sm leading-6 text-brand-muted">
                  {collection.description}
                </p>

                <p className="mt-5 inline-flex items-center gap-2 font-body text-sm text-brand-white transition-colors group-hover:text-brand-gold">
                  Explore Collection
                  <ArrowUpRight size={16} />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
