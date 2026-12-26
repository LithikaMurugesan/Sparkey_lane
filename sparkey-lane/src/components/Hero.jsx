// const Hero = () => {
//   return (
//     <section id="home" className="bg-brand-black text-brand-white py-16 px-6">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

//         {/* Hero Content */}
//         <div className="text-center md:text-left">
//           <p className="font-body text-brand-gold text-sm md:text-base tracking-wider mb-4">
//             HANDMADE • CUSTOM • ELEGANT
//           </p>

//           <h1 className="font-heading text-4xl md:text-6xl font-semibold text-brand-gold mb-6">
//             Accessories Made to Sparkle
//           </h1>

//           <p className="font-body text-brand-muted text-base md:text-lg max-w-xl mx-auto md:mx-0 mb-8">
//             Discover handmade accessories crafted with care, from everyday
//             styles to custom designs made just for you.
//           </p>

//           <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
//             <button className="bg-brand-gold text-brand-black px-6 py-3 font-medium rounded-lg hover:bg-brand-soft-gold transition">
//               Explore Collection
//             </button>

//             <button className="bg-green-600 text-white px-6 py-3 font-medium rounded-lg hover:bg-green-700 transition">
//               Order on WhatsApp
//             </button>
//           </div>
//         </div>

//         {/* Hero Image */}
//         <div className="flex justify-center">
//           <img
//             src="hero.jpg"
//             alt="Sparkey Lane handmade accessories"
//             className="w-full max-w-lg h-[420px] object-cover rounded-2xl"
//           />
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;



import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section id="home" className="bg-brand-black px-6 py-16 text-brand-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        {/* Hero Content */}
        <div className="text-center md:text-left">
          <p className="mb-4 font-body text-sm tracking-wider text-brand-gold md:text-base">
            HANDMADE • CUSTOM • ELEGANT
          </p>

          <h1 className="mb-6 font-heading text-4xl font-semibold text-brand-gold md:text-6xl">
            Accessories Made to Sparkle
          </h1>

          <p className="mx-auto mb-8 max-w-xl font-body text-base text-brand-muted md:mx-0 md:text-lg">
            Discover handmade accessories crafted with care, from everyday
            styles to custom designs made just for you.
          </p>

          <div className="flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
            <Link
              to="/#collections"
              className="rounded-lg bg-brand-gold px-6 py-3 text-center font-medium text-brand-black transition hover:bg-brand-soft-gold"
            >
              Explore Collection
            </Link>

            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-600 px-6 py-3 text-center font-medium text-white transition hover:bg-green-700"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex justify-center">
          <img
            src="/hero.jpg"
            alt="Sparkey Lane handmade accessories"
            className="h-[420px] w-full max-w-lg rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
