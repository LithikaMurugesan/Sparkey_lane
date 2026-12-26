
// import { BrowserRouter, Route, Routes } from "react-router-dom";

// import About from "./components/About";
// import FeaturedCollections from "./components/FeaturedCollections";
// import Hero from "./components/Hero";
// import Navbar from "./components/Navbar";
// import Products from "./components/Products";
// import WhyChooseUs from "./components/WhyChooseUs";
// import Contacts from "./components/Contacts";
// import Footer from "./components/Footer";

// import ProductDetails from "./pages/ProductDetails";
// import CollectionPage from "./pages/CollectionPage";

// function HomePage() {
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <FeaturedCollections />
//       <Products />
//       <WhyChooseUs />
//       <About />
//       <Contacts />
//       <Footer />
//     </>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Home page */}
//         <Route path="/" element={<HomePage />} />

//         {/* Collection details page */}
//         <Route
//           path="/collections/:slug"
//           element={
//             <>
//               <Navbar />
//               <CollectionPage />
//               <Footer />
//             </>
//           }
//         />

//         {/* Individual product details page */}
//         <Route
//           path="/products/:id"
//           element={
//             <>
//               <Navbar />
//               <ProductDetails />
//               <Footer />
//             </>
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


import { useEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import About from "./components/About";
import FeaturedCollections from "./components/FeaturedCollections";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";

import ProductDetails from "./pages/ProductDetails";
import CollectionPage from "./pages/CollectionPage";

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const sectionId = decodeURIComponent(hash.slice(1));

    // Wait for the new route to render before finding the section.
    const frame = requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedCollections />
      <Products />
      <WhyChooseUs />
      <About />
      <Contacts />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/collections/:slug"
          element={
            <>
              <Navbar />
              <CollectionPage />
              <Footer />
            </>
          }
        />

        <Route
          path="/products/:id"
          element={
            <>
              <Navbar />
              <ProductDetails />
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
