
import { useEffect, useState, useCallback } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  Navigate,
} from "react-router-dom";

import LoadingScreen from "./components/LoadingScreen";

import About from "./components/About";
import FeaturedCollections from "./components/FeaturedCollections";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";

import CollectionPage from "./pages/CollectionPage";
import ProductDetails from "./pages/ProductDetails";
import NotFound from "./pages/NotFound";

import AdminAuthProvider from "./context/AdminAuthContext.jsx";
import { useAdminAuth } from "./context/useAdminAuth";
import BusinessSettingsProvider from "./context/BusinessSettingsContext.jsx";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedAdminRoute from "./components/admin/ProtectedAdminRoute";

// Handle navigation to sections from any customer page.

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const sectionId = decodeURIComponent(hash.slice(1));

    let attempts = 0;
    let timer;
    let frame;

    const scrollToSection = () => {
      const section = document.getElementById(sectionId);

      if (!section) {
        attempts++;

        if (attempts < 60) {
          timer = setTimeout(scrollToSection, 100);
        }
        return;
      }

      // Wait until Home page products finish loading.
      const productsSection = document.getElementById("products");

      const productsLoaded =
        !productsSection ||
        productsSection.dataset.productsLoaded === "true";

      if (
        (sectionId === "about" || sectionId === "contact") &&
        !productsLoaded
      ) {
        attempts++;

        if (attempts < 60) {
          timer = setTimeout(scrollToSection, 100);
        }
        return;
      }

      frame = requestAnimationFrame(() => {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    };

    frame = requestAnimationFrame(scrollToSection);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [pathname, hash]);

  return null;
}


// Customer home page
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

// Admin login route
function AdminLoginRoute() {
  const { admin, loading } = useAdminAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking admin session...
      </div>
    );
  }

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  return <AdminLogin />;
}

// Application routes
function AppRoutes() {
  const location = useLocation();

  const [showLoading, setShowLoading] = useState(() => {
    const path = location.pathname;

    const isCustomerPage =
      path === "/" ||
      path.startsWith("/collections/") ||
      path.startsWith("/products/");

    return (
      isCustomerPage &&
      sessionStorage.getItem("sparkeylane-loading-shown") !== "true"
    );
  });

  const handleLoadingComplete = useCallback(() => {
    setShowLoading(false);
  }, []);

  return (
    <>
      {showLoading && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}

      <ScrollToHash />

      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* Collection page */}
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

        {/* Product details */}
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

        {/* Admin login */}
        <Route path="/admin/login" element={<AdminLoginRoute />} />

        {/* Protected admin dashboard */}
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        {/* Not found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

// Main application
function App() {
  return (
    <AdminAuthProvider>
      <BusinessSettingsProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </BusinessSettingsProvider>
    </AdminAuthProvider>
  );
}

export default App;
