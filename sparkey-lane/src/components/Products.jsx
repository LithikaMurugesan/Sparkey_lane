
import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { getProducts } from "../services/productService";
import { useBusinessSettings } from "../context/useBusinessSettings";

const categories = [
  "All",
  "Chains",
  "Earrings",
  "Bangles",
  "Bracelets",
  "Hair Accessories",
  "Anklets",
  "Scrunchies",
];

const Products = () => {
  const { settings } = useBusinessSettings();

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getWhatsAppUrl = (product) => {
    const message = `Hi SparkeyLane! I'm interested in ${product.name}. Could you share the price and availability?`;

    return `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        setError(error.message || "Unable to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  useEffect(() => {
    if (!selectedProduct) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProduct]);

  return (
    <section
  id="products"
  data-products-loaded={loading ? "false" : "true"}
  className="bg-brand-black px-4 py-20 text-brand-white sm:px-6 lg:py-24"
>
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-brand-gold" />

            <p className="font-body text-xs font-medium uppercase tracking-[0.3em] text-brand-gold">
              Made to Make You Shine
            </p>

            <span className="h-px w-8 bg-brand-gold" />
          </div>

          <h2 className="mt-5 font-heading text-4xl leading-tight text-brand-white sm:text-5xl">
            Our <span className="text-brand-gold">Collection</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-body text-sm leading-7 text-brand-muted sm:text-base">
            Little details, beautiful designs, and accessories that make your
            everyday style feel special.
          </p>
        </div>

        <div
          className="mt-10 flex gap-2 overflow-x-auto pb-3 sm:flex-wrap sm:justify-center"
          aria-label="Filter products by category"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2.5 font-body text-xs transition duration-300 sm:px-5 sm:text-sm ${
                  isActive
                    ? "border-brand-gold bg-brand-gold text-brand-black"
                    : "border-white/15 bg-transparent text-brand-muted hover:border-brand-gold/70 hover:text-brand-gold"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {loading && (
          <p className="py-16 text-center font-body text-sm text-brand-muted">
            Loading products...
          </p>
        )}

        {!loading && error && (
          <p className="py-16 text-center font-body text-sm text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <div className="mt-8 grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-7">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-dark transition duration-300 hover:-translate-y-1 hover:border-brand-gold/40"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    aria-label={`View ${product.name}`}
                    className="relative block w-full overflow-hidden bg-[#202020] p-2 text-left sm:p-3"
                  >
                    <div className="flex h-40 items-center justify-center overflow-hidden rounded-xl bg-[#202020] sm:h-60 lg:h-64">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105 sm:p-4"
                      />
                    </div>

                    <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-brand-dark/95 text-brand-gold">
                      <ArrowUpRight size={17} />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-3 sm:p-5">
                    <p className="font-body text-[10px] uppercase tracking-[0.15em] text-brand-gold sm:text-xs">
                      {product.category}
                    </p>

                    <h3 className="mt-2 min-h-[2.8rem] font-heading text-sm leading-6 text-brand-white sm:text-xl">
                      {product.name}
                    </h3>

                    <div className="my-3 h-px bg-white/10 sm:my-4" />

                    <p className="font-body text-[11px] text-brand-muted sm:text-sm">
                      Price on enquiry
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="mt-auto w-full rounded-lg border border-brand-gold/60 px-2 py-2.5 font-body text-xs font-medium text-brand-gold hover:bg-brand-gold hover:text-brand-black sm:mt-4 sm:py-3 sm:text-sm"
                    >
                      View Details
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <p className="py-16 text-center font-body text-sm text-brand-muted">
                No products found in this category.
              </p>
            )}
          </>
        )}

        {selectedProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedProduct(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-dialog-title"
              className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-brand-gold/30 bg-brand-dark shadow-2xl sm:rounded-3xl"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close product details"
                onClick={() => setSelectedProduct(null)}
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-brand-dark/95 text-brand-white transition hover:border-brand-gold hover:text-brand-gold"
              >
                <X size={20} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="flex min-h-64 items-center justify-center bg-[#202020] p-5 sm:p-8 md:min-h-[480px]">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="max-h-[45vh] w-full rounded-xl object-contain md:max-h-[600px]"
                  />
                </div>

                <div className="flex flex-col justify-center p-5 sm:p-8 md:p-10">
                  <p className="font-body text-xs uppercase tracking-[0.25em] text-brand-gold">
                    {selectedProduct.category}
                  </p>

                  <h3
                    id="product-dialog-title"
                    className="mt-4 pr-12 font-heading text-2xl leading-snug text-brand-white sm:text-3xl"
                  >
                    {selectedProduct.name}
                  </h3>

                  <div className="mt-5 h-px w-16 bg-brand-gold" />

                  <p className="mt-5 font-body text-sm leading-7 text-brand-muted">
                    {selectedProduct.description}
                  </p>

                  {selectedProduct.customizable && (
                    <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4">
                      <p className="font-body text-sm font-medium text-brand-gold">
                        Interested in customization?
                      </p>

                      <p className="mt-2 font-body text-xs leading-6 text-brand-muted">
                        Custom options may be available. Please enquire about
                        colours and design choices.
                      </p>
                    </div>
                  )}

                  <a
                    href={getWhatsAppUrl(selectedProduct)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-green-600 px-5 py-3.5 font-body text-sm font-semibold text-white transition hover:bg-green-700"
                  >
                    Enquire on WhatsApp
                    <ArrowUpRight size={16} />
                  </a>

                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-brand-gold px-5 py-3.5 font-body text-sm font-semibold text-brand-black transition hover:bg-brand-soft-gold"
                  >
                    Enquire on Instagram
                    <ArrowUpRight size={16} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="mt-3 w-full rounded-full border border-white/15 px-5 py-3 font-body text-sm text-brand-muted transition hover:border-brand-gold hover:text-brand-white"
                  >
                    Continue Browsing
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
