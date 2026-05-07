import { ThemeProvider } from "./contexts/ThemeContext";
import { ToastContainer } from "react-toastify";
import { Loader } from "lucide-react";

import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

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

  useEffect(() => {
    // Smooth scroll to top
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
};

const App = () => {
  const { authUser, isCheckingAuth } = useSelector((state) => state.auth);
  const { products } = useSelector((state) => state.product);
  const dispatch = useDispatch();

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
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <ThemeProvider>
        <BrowserRouter>
          {/* Global SEO for default pages */}
          <AppHelmet />

          {/* Scroll to top on route change */}
          <ScrollToTop />

          <div className="min-h-screen bg-background">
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
      </ThemeProvider>
    </>
  );
};

export default App;

/*  The code
useEffect(() => {
  if (!authUser) dispatch(getUser());
}, [dispatch, authUser]);

🔹 What is authUser?
    -- authUser = logged-in user data
    -- If user is logged in → authUser has data
    -- If user is NOT logged in → authUser is null / undefined

🔹 What does !authUser mean?
  !authUser means:
      authUser	      !authUser
      null	          true
      undefined	      true
      {} (user data)	false

So:
  “If there is NO user”

🔹 What does dispatch(getUser()) do?

It asks the backend:
    “Is the user already logged in?
    If yes, give me the user info.”

This is usually done using: cookies, tokens, sessions

🔹 So the full sentence becomes:

When the app loads or authUser changes →
if there is no logged-in user → ask the server for one

🔄 When does this useEffect run?

Because of this part: [dispatch, authUser]

It runs:
    First time app loads
    Whenever authUser changes

🔁 Timeline (Very Important)
      🟢 App starts
      authUser = null
      ✅ condition true → call getUser()
      🟢 Server responds
      authUser = { id: 1, name: "Dip" }


❌ condition false → DO NOT call again
      🟢 User logs out
      authUser = null
      ✅ condition true → call getUser() again
      (check if session still exists)

❓ Why not just this?
useEffect(() => {
  dispatch(getUser());
}, []);

❌ Problem
    Runs only once
    After logout → won’t re-check
    Can cause auth bugs

✅ Why this version is better
    if (!authUser) dispatch(getUser());

    ✔️ Avoids unnecessary API calls
    ✔️ Re-checks auth when needed
    ✔️ Prevents infinite loop
    ✔️ Professional Redux pattern

🧠 Real-Life Example
Imagine a security guard:
      “If I don’t see your ID → I’ll check your records.”
That’s exactly what this code does.

🧩 Simple Version (If you want beginner-friendly)
        useEffect(() => {
          dispatch(getUser());
        }, [dispatch]);
This is also 100% valid, just less smart.
*/
