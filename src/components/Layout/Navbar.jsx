import {
  Menu,
  User,
  ShoppingCart,
  Sun,
  Moon,
  Search,
  LayoutDashboard,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";

import { useDispatch, useSelector } from "react-redux";
import {
  toggleAuthPopup,
  toggleCart,
  toggleSearchBar,
  toggleSidebar,
} from "../../store/slices/popupSlice";
import { DASHBOARD_URL } from "../../config/dashboardUrl";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  // useDispatch is a React hook that allows you to send actions to Redux so you can change the state.
  // Because Redux state cannot be changed directly. Instead, we must dispatch an action to update it.
  const dispatch = useDispatch();

  const { authUser } = useSelector((state) => state.auth);
  const isAdmin = authUser?.role?.toLowerCase() === "admin";

  // useDispatch = update data or state or trigger actions
  // useSelector = read data or get state from the store

  // useSelector is a React hook that lets you read values from Redux store.
  // Because Redux keeps data in a global store, and we need a way to get that data inside any component.

  // Here we can destructure cart from state.cart => cart is the name of the slice and also the property in initialState => initialState: { cart: [] } is starting/default state.
  // const cart = useSelector((state) => state.cart.cart);
  const { cart } = useSelector((state) => state.cart);

  // =============================================
  // Calculate total quantity of items in the cart
  // =============================================
  let cartItemsCount = 0;
  if (cart) {
    cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  }
  // Count only how many items in cart
  //const cartItemsCount = cart?.length || 0;

  return (
    <nav className="fixed left-0 top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-1 sm:px-2 md:px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left - Hamburger Menu */}
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            <Menu className="w-6 h-6 text-foreground" />
          </button>

          {/* Center - Logo */}
          <div className="flex-1 flex justify-center">
            <Link
              to="/"
              className="text-xl sm:text-2xl font-bold text-primary hover:opacity-80"
            >
              Deep Store
            </Link>
          </div>

          {/* Right - Theme Toggle, Search, User, Cart, Dashboard */}

          {/* <div
            className={`flex items-center ${authUser?.role?.toLowerCase() === "admin" ? "space-x-0 sm:space-x-2" : "space-x-1 sm:space-x-2"}`}
          >
          <div
            className={`flex items-center sm:space-x-2 ${
              isAdmin ? "space-x-0.5" : "space-x-1"
            }`}
          > */}

          <div
            className={`flex items-center sm:space-x-2 space-x-${isAdmin ? "0" : "0.5"}`}
          >
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-foreground" />
              ) : (
                <Moon className="w-5 h-5 text-foreground" />
              )}
            </button>
            {/* Search Icon */}
            <button
              onClick={() => dispatch(toggleSearchBar())}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <Search className="w-5 h-5 text-foreground" />
            </button>
            {/* User Profile */}
            <button
              onClick={() => dispatch(toggleAuthPopup())}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <User className="w-5 h-5 text-foreground" />
            </button>
            {/* Cart */}
            <button
              onClick={() => dispatch(toggleCart())}
              className="relative p-2 rounded-lg hover:bg-secondary transition-colors group"
            >
              <ShoppingCart className="w-5 h-5 text-foreground" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-semibold w-5 h-5 flex items-center justify-center rounded-full group-hover:-translate-y-1 group-hover:scale-105 active:scale-100 transition-transform duration-200">
                  {cartItemsCount > 99 ? "99+" : cartItemsCount}
                </span>
              )}
            </button>

            {/* Admin Dashboard Button */}
            {isAdmin && (
              <a
                href={DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
              >
                <LayoutDashboard className="w-5 h-5 text-lime-700 dark:text-lime-400" />
              </a>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
