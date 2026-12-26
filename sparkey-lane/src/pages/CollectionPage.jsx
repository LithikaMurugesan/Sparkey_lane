
// import { Link, useParams } from "react-router-dom";
// import { ArrowLeft, ArrowUpRight } from "lucide-react";


// const collections = {
//   chains: {
//     name: "Chains",
//     description: "Discover delicate chains for everyday wear and special occasions.",
//     products: [
//       {
//         id: 1,
//         name: "Decorative Chains",
//         image: "/product-chain.jpg",
//         category: "Chains",
//       },
//     ],
//   },

//   earrings: {
//     name: "Earrings",
//     description: "Explore earrings, studs, jhumkas and more.",
//     products: [
//       {
//         id: 2,
//         name: "Traditional Jhumka Earrings",
//         image: "/product-earings.jpg",
//         category: "Earrings",
//       },
//     ],
//   },

//   bangles: {
//     name: "Bangles",
//     description: "Find colourful bangles and beautiful custom designs.",
//     products: [
//       {
//         id: 3,
//         name: "Decorative Bangle Set",
//         image: "/product-bangles.jpg",
//         category: "Bangles",
//       },
//     ],
//   },

//   bracelets: {
//     name: "Bracelets",
//     description: "Discover beautiful bracelets for everyday wear and gifting.",
//     products: [
//       {
//         id: 5,
//         name: "Beaded Bracelets",
//         image: "/product-bracelets.jpg",
//         category: "Bracelets",
//       },
//     ],
//   },

//   "hair-accessories": {
//     name: "Hair Accessories",
//     description: "Explore stylish scrunchies and decorative hair clips.",
//     products: [
//       {
//         id: 4,
//         name: "Velvet Scrunchies",
//         image: "/product-scrunchies.jpg",
//         category: "Hair Accessories",
//       },
//       {
//         id: 6,
//         name: "Decorative Hair Clips",
//         image: "/product-clips.jpg",
//         category: "Hair Accessories",
//       },
//     ],
//   },

//   anklets: {
//     name: "Anklets",
//     description: "Discover elegant anklets for every occasion.",
//     products: [
//       {
//         id: 7,
//         name: "Beaded Anklet",
//         image: "/product-anklets.jpg",
//         category: "Anklets",
//       },
//     ],
//   },

//   scrunchies: {
//     name: "Scrunchies",
//     description: "Add a little colour to your everyday style.",
//     products: [
//       {
//         id: 4,
//         name: "Velvet Scrunchies",
//         image: "/product-scrunchies.jpg",
//         category: "Hair Accessories",
//       },
//     ],
//   },

//   "custom-accessories": {
//     name: "Custom Accessories",
//     description: "Explore personalised accessories made to suit your style.",
//     products: [
//       {
//         id: 3,
//         name: "Decorative Bangle Set",
//         image: "/product-bangles.jpg",
//         category: "Bangles",
//       },
//       {
//         id: 5,
//         name: "Beaded Bracelets",
//         image: "/product-bracelets.jpg",
//         category: "Bracelets",
//       },
//     ],
//   },
// };


// const CollectionPage = () => {
//   const { slug } = useParams();
//   const collection = collections[slug];

//   if (!collection) {
//     return (
//       <main className="flex min-h-screen flex-col items-center justify-center bg-brand-black px-6 text-center text-brand-white">
//         <h1 className="font-heading text-3xl text-brand-gold">
//           Collection not found
//         </h1>
//         <p className="mt-3 text-brand-muted">
//           This collection may not be available.
//         </p>
//         <Link
//           to="/"
//           className="mt-6 text-brand-gold underline underline-offset-4"
//         >
//           Return to homepage
//         </Link>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-brand-black px-5 py-12 text-brand-white sm:px-8 md:py-16">
//       <div className="mx-auto max-w-7xl">
//         <Link
//           to="/#collections"
//           className="inline-flex items-center gap-2 text-sm text-brand-muted transition hover:text-brand-gold"
//         >
//           <ArrowLeft size={17} />
//           Back to collections
//         </Link>

//         <div className="mb-10 mt-8 text-center">
//           <p className="font-body text-xs uppercase tracking-[0.25em] text-brand-muted">
//             Sparkey Lane
//           </p>
//           <h1 className="mt-3 font-heading text-4xl text-brand-gold md:text-5xl">
//             {collection.name}
//           </h1>
//           <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-brand-muted md:text-base">
//             {collection.description}
//           </p>
//         </div>

//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {collection.products.map((product) => (
//             <article
//               key={product.id}
//               className="overflow-hidden rounded-xl border border-white/10 bg-brand-dark transition hover:border-brand-gold/40"
//             >
//               <Link
//                 to={`/products/${product.id}`}
//                 className="group block"
//               >
//                 <div className="flex h-64 items-center justify-center overflow-hidden bg-[#202020] p-4">
//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     loading="lazy"
//                     className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
//                   />
//                 </div>

//                 <div className="p-5">
//                   <p className="text-xs text-brand-muted">
//                     {product.category}
//                   </p>
//                   <div className="mt-2 flex items-center justify-between gap-3">
//                     <h2 className="font-heading text-xl text-brand-gold">
//                       {product.name}
//                     </h2>
//                     <ArrowUpRight
//                       size={19}
//                       className="shrink-0 text-brand-white transition group-hover:text-brand-gold"
//                     />
//                   </div>
//                   <p className="mt-4 text-sm text-brand-white">
//                     View Product Details
//                   </p>
//                 </div>
//               </Link>
//             </article>
//           ))}
//         </div>
//       </div>
//     </main>
//   );
// };

// export default CollectionPage;




import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { products } from "../data/products";

const collections = {
  chains: {
    name: "Chains",
    description:
      "Discover delicate chains for everyday wear and special occasions.",
  },
  earrings: {
    name: "Earrings",
    description: "Explore earrings, studs, jhumkas and more.",
  },
  bangles: {
    name: "Bangles",
    description: "Find colourful bangles and beautiful custom designs.",
  },
  bracelets: {
    name: "Bracelets",
    description:
      "Discover beautiful bracelets for everyday wear and gifting.",
  },
  "hair-accessories": {
    name: "Hair Accessories",
    description: "Explore stylish scrunchies and decorative hair clips.",
  },
  anklets: {
    name: "Anklets",
    description: "Discover elegant anklets for every occasion.",
  },
  scrunchies: {
    name: "Scrunchies",
    description: "Add a little colour to your everyday style.",
  },
  "custom-accessories": {
    name: "Custom Accessories",
    description:
      "Explore personalised accessories made to suit your style.",
  },
};

const CollectionPage = () => {
  const { slug } = useParams();
  const collection = collections[slug];

  if (!collection) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-brand-black px-6 text-center text-brand-white">
        <h1 className="font-heading text-3xl text-brand-gold">
          Collection not found
        </h1>
        <p className="mt-3 text-brand-muted">
          This collection may not be available.
        </p>
        <Link
          to="/#collections"
          className="mt-6 text-brand-gold underline underline-offset-4"
        >
          Return to collections
        </Link>
      </main>
    );
  }

  
const collectionProducts =
  slug === "custom-accessories"
    ? products.filter((product) => product.customizable)
    : slug === "hair-accessories"
      ? products.filter((product) => product.category === "Hair Accessories")
      : products.filter((product) => product.collection === slug);

  return (
    <main className="min-h-screen bg-brand-black px-5 py-12 text-brand-white sm:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/#collections"
          className="inline-flex items-center gap-2 text-sm text-brand-muted transition hover:text-brand-gold"
        >
          <ArrowLeft size={17} />
          Back to collections
        </Link>

        <div className="mb-10 mt-8 text-center">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-brand-muted">
            Sparkey Lane
          </p>
          <h1 className="mt-3 font-heading text-4xl text-brand-gold md:text-5xl">
            {collection.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-brand-muted md:text-base">
            {collection.description}
          </p>
        </div>

        {collectionProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {collectionProducts.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-xl border border-white/10 bg-brand-dark transition hover:border-brand-gold/40"
              >
                <Link
                  to={`/products/${product.id}`}
                  className="group block"
                >
                  <div className="flex h-64 items-center justify-center overflow-hidden bg-[#202020] p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-xs text-brand-muted">
                      {product.category}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <h2 className="font-heading text-xl text-brand-gold">
                        {product.name}
                      </h2>
                      <ArrowUpRight
                        size={19}
                        className="shrink-0 text-brand-white transition group-hover:text-brand-gold"
                      />
                    </div>
                    <p className="mt-4 text-sm text-brand-white">
                      View Product Details
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-brand-muted">
            No products are currently available in this collection.
          </p>
        )}
      </div>
    </main>
  );
};

export default CollectionPage;
