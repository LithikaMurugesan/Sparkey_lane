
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

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    const sectionId = decodeURIComponent(hash.slice(1));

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

        <Route path="/admin/login" element={<AdminLoginRoute />} />

        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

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
