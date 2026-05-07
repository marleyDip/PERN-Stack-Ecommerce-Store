import { ToastContainer } from "react-toastify";

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import { useEffect, Suspense, lazy } from "react";
import { useScroll } from "./contexts/ScrollContext";

import { useDispatch, useSelector } from "react-redux";
import { getUser } from "./store/slices/authSlice";
import {
  fetchAllCategory,
  fetchAllProducts,
} from "./store/slices/productSlice";

import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "./contexts/ThemeProvider";
import { ScrollProvider } from "./contexts/ScrollProvider";

// Layout Components (keep important ones non-lazy for UX)
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import AppHelmet from "./components/AppHelmet";

// Lazy Load Layout Components (optional but optimized)
const Sidebar = lazy(() => import("./components/Layout/Sidebar"));
const SearchOverlay = lazy(() => import("./components/Layout/SearchOverlay"));
const CartSidebar = lazy(() => import("./components/Layout/CartSidebar"));
const ProfilePanel = lazy(() => import("./components/Layout/ProfilePanel"));
const LoginModal = lazy(() => import("./components/Layout/LoginModal"));

// Lazy Load Pages
const Index = lazy(() => import("./pages/Home"));

const Products = lazy(() => import("./pages/Products"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));

const Blogs = lazy(() => import("./pages/Blogs"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));

const TeamMembers = lazy(() => import("./pages/TeamMembers"));
const TeamMemberDetailPage = lazy(() => import("./pages/TeamMemberDetailPage"));

const Cart = lazy(() => import("./pages/Cart"));
const Orders = lazy(() => import("./pages/Orders"));
const Payment = lazy(() => import("./pages/Payment"));

const About = lazy(() => import("./pages/About"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Contact = lazy(() => import("./pages/Contact"));

const NotFound = lazy(() => import("./pages/NotFound"));

// ===========================
// Smart ScrollToTop Component
// ===========================
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const { scrollRef } = useScroll();

  useEffect(() => {
    const el = scrollRef?.current;
    if (!el) return;

    el.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname, scrollRef]);

  return null;
};

// ================
// Loader Component
// ================
const PageLoader = () => (
  <div className="flex flex-col items-center justify-center h-screen gap-6">
    {/* Brand Name */}
    <div className="text-3xl font-bold tracking-wide text-primary animate-pulse">
      Deep Store
    </div>

    {/* Animated Dots */}
    <div className="flex gap-2">
      <span className="w-3 h-3 bg-primary/70 rounded-full animate-bounce"></span>
      <span className="w-3 h-3 bg-primary rounded-full animate-bounce delay-150"></span>
      <span className="w-3 h-3 bg-primary/70 rounded-full animate-bounce delay-300"></span>
    </div>
  </div>
);

// =============================
// Main App Component (InnerApp) - Handles Logic and Routing
// =============================
const InnerApp = () => {
  const dispatch = useDispatch();
  const { scrollRef } = useScroll();

  const { authUser, isCheckingAuth } = useSelector((state) => state.auth);
  const { products } = useSelector((state) => state.product);

  // Check authentication & fetch user data, categories and products on app load
  useEffect(() => {
    dispatch(getUser());

    dispatch(fetchAllCategory());
    dispatch(
      fetchAllProducts({
        availability: "",
        price: "0-300000",
        category: "",
        ratings: "",
        search: "",
        page: 1,
      }),
    );
  }, [dispatch]);

  // Global loading state
  if ((isCheckingAuth && !authUser) || !products) {
    return <PageLoader />;
  }

  return (
    <>
      {/* SEO */}
      <AppHelmet />

      {/* Scroll Fix */}
      <ScrollToTop />

      {/* Main Content Container */}
      <div
        ref={scrollRef}
        className="h-[100dvh] overflow-y-auto scrollbar-hide bg-background"
      >
        <Navbar />

        {/* Layout Lazy Components */}
        <Suspense fallback={null}>
          <Sidebar />
          <SearchOverlay />
          <CartSidebar />
          <ProfilePanel />
          <LoginModal />
        </Suspense>

        {/* Routes with Suspense */}
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/password/reset/:token" element={<Index />} />

            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />

            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />

            <Route path="/team-members" element={<TeamMembers />} />
            <Route
              path="/team-member/:teamMemberSlug"
              element={<TeamMemberDetailPage />}
            />

            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/payment" element={<Payment />} />

            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>

        <Footer />
      </div>

      <ToastContainer />
    </>
  );
};

// =================================
// Root App Component with Providers
// =================================
const App = () => {
  return (
    <>
      <HelmetProvider>
        <ThemeProvider>
          <ScrollProvider>
            <BrowserRouter>
              <InnerApp />
            </BrowserRouter>
          </ScrollProvider>
        </ThemeProvider>
      </HelmetProvider>
    </>
  );
};

export default App;
