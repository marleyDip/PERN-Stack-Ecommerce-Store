import { ToastContainer } from "react-toastify";
import { Loader } from "lucide-react";

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useScroll } from "./contexts/ScrollContext";

import { useDispatch, useSelector } from "react-redux";
import { getUser } from "./store/slices/authSlice";
import {
  fetchAllCategory,
  fetchAllProducts,
} from "./store/slices/productSlice";

// Layout Components
import Navbar from "./components/Layout/Navbar";
import Sidebar from "./components/Layout/Sidebar";
import SearchOverlay from "./components/Layout/SearchOverlay";
import CartSidebar from "./components/Layout/CartSidebar";
import ProfilePanel from "./components/Layout/ProfilePanel";
import LoginModal from "./components/Layout/LoginModal";
import Footer from "./components/Layout/Footer";

// Pages
import Index from "./pages/Home";

import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";

import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";

import TeamMembers from "./pages/TeamMembers";
import TeamMemberDetailPage from "./pages/TeamMemberDetailPage";

import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Payment from "./pages/Payment";

import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";

import NotFound from "./pages/NotFound";
import AppHelmet from "./components/AppHelmet";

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
/* const PageLoader = () => (
  <div className="flex items-center justify-center h-screen bg-background">
    <div className="relative w-20 h-20">
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 blur-xl opacity-70 animate-spin"></div>
      <div className="w-20 h-20 rounded-full border-4 border-t-transparent border-white animate-spin"></div>
    </div>
  </div>
); */

/* const PageLoader = () => (
    <div className="flex items-center justify-center h-screen">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full border-2 border-primary/20"></div>

        <div className="absolute w-4 h-4 bg-primary rounded-full animate-[orbit_1.2s_linear_infinite]"></div>
      </div>
    </div>
  );

 @keyframes orbit {
    0% {
      transform: rotate(0deg) translateX(30px) rotate(0deg);
    }
    100% {
      transform: rotate(360deg) translateX(30px) rotate(-360deg);
    }
  }
*/

const PageLoader = () => (
  <div className="flex items-center justify-center h-screen gap-4 text-lg font-medium ">
    <Loader className="size-10 animate-spin" /> Deep Store Loading...
  </div>
);

const App = () => {
  const dispatch = useDispatch();
  const { scrollRef } = useScroll();

  const { authUser, isCheckingAuth } = useSelector((state) => state.auth);
  const { products } = useSelector((state) => state.product);

  // Check authentication once on app load
  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  useEffect(() => {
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

  useEffect(() => {
    dispatch(fetchAllCategory());
  }, [dispatch]);

  // Global loading screen while auth is being checked and product is not load
  if ((isCheckingAuth && !authUser) || !products) {
    return <PageLoader />;
  }

  return (
    <>
      <BrowserRouter>
        {/* Global SEO for default pages */}
        <AppHelmet />

        {/* Scroll to top on route change */}
        <ScrollToTop />

        {/* In CSS, dvh stands for Dynamic Viewport Height. It is a modern viewport unit designed to solve layout issues on mobile devices where browser UI elements (like address bars) appear or disappear as a user scrolls.*/}
        <div
          ref={scrollRef}
          className="h-[100dvh] overflow-y-auto scrollbar-hide bg-background"
        >
          <Navbar />
          <Sidebar />
          <SearchOverlay />
          <CartSidebar />
          <ProfilePanel />
          <LoginModal />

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

          <Footer />
        </div>

        <ToastContainer />
      </BrowserRouter>
    </>
  );
};

export default App;
