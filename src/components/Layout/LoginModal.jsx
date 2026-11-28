import {
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

import {
  forgotPassword,
  login,
  register,
  resetPassword,
} from "../../store/slices/authSlice";
import { toggleAuthPopup } from "../../store/slices/popupSlice";

const LoginModal = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const { authUser, isSigninUp, isLoggingIn, isRequestingForToken } =
    useSelector((state) => state.auth);
  const { isAuthPopupOpen } = useSelector((state) => state.popup);

  const [mode, setMode] = useState("signin"); // signin |  signup| forgot | reset
  // Instead of multiple useState, use one object state (Boolean - Show or Hide Password). More scalable and cleaner when you have multiple password fields.
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });

  // =============================================
  // Dynamic Toggle Show or Hide Password Function
  // =============================================
  const togglePassword = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  // ===============
  // Fetch Form Data
  // ===============
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Demo Admin Credentials
  const ADMIN_DEMO = {
    email: "dip.akand9899@gmail.com",
    password: "12341234",
  };

  // Autofill Admin Credentials
  const handleAdminDemo = () => {
    setFormData((prev) => ({
      ...prev,
      email: ADMIN_DEMO.email,
      password: ADMIN_DEMO.password,
    }));
  };

  // =============
  // Handle Submit
  // =============
  const handleSubmit = (e) => {
    // Prevent page reload on form submit
    e.preventDefault();

    // Create FormData for sending form values (supports files if needed later)
    const data = new FormData();

    /**
     * Common fields for login & signup
     */
    data.append("email", formData.email);
    data.append("password", formData.password);

    /**
     * Add name only when signing up
     */
    if (mode === "signup") {
      data.append("name", formData.name);
    }

    /**
     * FORGOT PASSWORD FLOW
     * --------------------
     * Sends email to receive password reset link
     * After success:
     *  - Close auth popup
     *  - Switch back to sign-in mode
     */
    if (mode === "forgot") {
      dispatch(forgotPassword({ email: formData.email })).then(() => {
        dispatch(toggleAuthPopup());
        setMode("signin");
      });
      return; // Stop further execution
    }

    /**
     * RESET PASSWORD FLOW
     * -------------------
     * pop() is an Array method that removes the last element from an array and returns that element.
     * Token is taken from URL
     * Example URL: /password/reset/:token
     */
    if (mode === "reset") {
      const token = location.pathname.split("/").pop();

      dispatch(
        resetPassword({
          token,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        }),
      );
      return; // Stop further execution
    }

    /**
     * AUTHENTICATION FLOW
     * -------------------
     * Signup → register API
     * Signin → login API
     */
    if (mode === "signup") {
      dispatch(register(data));
    } else {
      dispatch(login(data));
    }

    /**
     * Clear form after successful authentication
     */
    if (authUser) {
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }
  };

  // ========================================================
  // Detect reset password URL and open popup with reset mode
  // ========================================================
  useEffect(() => {
    if (location.pathname.startsWith("/password/reset/")) {
      setMode("reset");
      dispatch(toggleAuthPopup());
    }
  }, [location.pathname, dispatch]);

  // If popup closed or user logged in → don't render UI panel
  if (!isAuthPopupOpen || authUser) return null;

  // When isSignUp is true then isLoading = true
  let isLoading = isSigninUp || isLoggingIn || isRequestingForToken;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Overlay */}
        <div className="absolute inset-0 backdrop-blur-sm bg-[hsla(var(--glass-bg))]" />

        <div className="relative w-full max-w-md mx-4 z-10 glass-panel animate-fade-in-up">
          {/* Header , Close & Back Icon button */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              {/* Back indicator icon */}
              {/* {mode === "forgot" && (
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className="p-2 rounded-lg glass-card hover:glow-on-hover animate-smooth"
                >
                  <ChevronLeft className="w-5 h-5 text-primary hover:rotate-180 hover:scale-110 hover:active:scale-95 transition-transform duration-200" />
                </button>
              )} */}

              {/* Header */}
              <h2 className="text-2xl font-bold text-primary">
                {mode === "reset"
                  ? "Reset Password"
                  : mode === "signup"
                    ? "Create Account"
                    : mode === "forgot"
                      ? "Forgot Password"
                      : "Welcome Back"}
              </h2>
            </div>

            {/* Back & Close Icon button */}
            {mode === "forgot" ? (
              /* Back Icon */
              <button
                type="button"
                onClick={() => setMode("signin")}
                className="p-2 rounded-lg glass-card group hover:translate-x-1 hover:glow-on-hover transition-transform animate-smooth duration-200"
              >
                <ChevronRight className="w-5 h-5 text-primary group-hover:rotate-180 group-hover:scale-110 group-hover:active:scale-95 transition-transform duration-200" />
              </button>
            ) : (
              /* Close Icon */
              <button
                onClick={() => dispatch(toggleAuthPopup())}
                className="p-2 rounded-lg glass-card group hover:-translate-y-1 hover:glow-on-hover transition-transform animate-smooth duration-200"
              >
                <X className="w-5 h-5 text-primary group-hover:rotate-180 group-hover:scale-110 group-hover:active:scale-95 transition-transform duration-200" />
              </button>
            )}

            {/* <div className="flex items-center gap-2">
              {mode === "forgot" && (
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className="p-2 rounded-lg glass-card hover:translate-y-1 hover:glow-on-hover transition-transform animate-smooth duration-200"
                >
                  <ChevronRight className="w-5 h-5 text-primary hover:rotate-180 hover:scale-110 hover:active:scale-95 transition-transform duration-200" />
                </button>
              )}

              <button
                onClick={() => dispatch(toggleAuthPopup())}
                className="p-2 rounded-lg glass-card hover:-translate-y-1 hover:glow-on-hover transition-transform animate-smooth duration-200"
              >
                <X className="w-5 h-5 text-primary hover:rotate-180 hover:scale-110 hover:active:scale-95 transition-transform duration-200" />
              </button>
            </div> */}
          </div>

          {/* Authenticate Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name  field (signup) - Only For Signup */}
            {mode === "signup" && (
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                  }}
                  className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none"
                  required
                />
              </div>
            )}

            {/* Email field (login / signup / forgot) - Hidden only reset Mode or ALways Visible Except For Reset Mode */}
            {mode !== "reset" && (
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                  }}
                  className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none"
                  required
                />
              </div>
            )}

            {/* Password field (login / signup / reset) -- Hidden only forgot Mode or ALways Visible Except For Forgot Mode */}
            {mode !== "forgot" && (
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                <input
                  type={showPassword.password ? "text" : "password"}
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({ ...formData, password: e.target.value });
                  }}
                  className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none"
                  required
                />

                {/* Show / Hide Password button */}
                <button
                  type="button"
                  onClick={() => togglePassword("password")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                >
                  {showPassword.password ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            )}

            {/* Confirm password field (reset) - Only Visible For Reset Mode */}
            {mode === "reset" && (
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                <input
                  type={showPassword.confirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={(e) => {
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    });
                  }}
                  className="w-full pl-10 pr-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none"
                  required
                />

                {/* Show / Hide Password button */}
                <button
                  type="button"
                  onClick={() => togglePassword("confirmPassword")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                >
                  {showPassword.confirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            )}

            {/* Forgot Password Toggle Button or Link */}
            {mode === "signin" && (
              <div className="text-right text-sm font-semibold">
                <button
                  type="button"
                  onClick={() => setMode("forgot")}
                  className="text-primary hover:text-accent animate-smooth"
                >
                  Forgot Password
                </button>
              </div>
            )}

            {/* Admin Demo Access */}
            {mode === "signin" && (
              <button
                type="button"
                onClick={handleAdminDemo}
                disabled={isLoading}
                className="group relative w-full overflow-hidden rounded-xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 p-3 transition-all duration-300 hover:border-emerald-500/60 hover:shadow-lg hover:shadow-emerald-500/10 disabled:opacity-50"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <span className="relative flex items-center justify-between">
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-500 transition-transform duration-300 group-hover:scale-110">
                      <ShieldCheck className="h-5 w-5" />
                    </span>

                    <span className="flex flex-col items-start gap-0.5">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                        Admin Demo Access
                        <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Click to autofill admin credentials
                      </span>
                    </span>
                  </span>

                  <ChevronRight className="h-5 w-5 text-emerald-500 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 gap-3 gradient-primary flex items-center justify-center text-primary-foreground rounded-lg font-semibold animate-smooth ${
                isLoading
                  ? "opacity-70 cursor-not-allowed"
                  : "hover:glow-on-hover"
              } `}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>
                    {mode === "reset"
                      ? "Resetting Password..."
                      : mode === "signin"
                        ? "Signing Up..."
                        : mode === "forgot"
                          ? "Requesting for Email..."
                          : "Signing In..."}
                  </span>
                </>
              ) : mode === "reset" ? (
                "Reset Password"
              ) : mode === "signup" ? (
                "create Account"
              ) : mode === "forgot" ? (
                "Send Reset Email"
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Signin / Signup Toggle Mode */}
          {["signin", "signup"].includes(mode) && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => {
                  setMode((prev) => (prev === "signup" ? "signin" : "signup"));
                }}
                className="text-primary hover:text-orange-600 animate-smooth"
              >
                {mode === "signup"
                  ? "Already have an account? Sign in"
                  : "Don't have an account? Sign up"}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default LoginModal;

/* useLocation().pathname.split("/").pop();

  <Route path="/password/reset/:token" />
  {
    pathname: "/password/reset/5c293208989663533f03e58a7ed546cc2ad15947",
    search: "",
    hash: "",
    state: null
  }

    = The useLocation() hook is a core feature of React Router DOM that provides access to the current location object, which represents the current URL in the browser.
    = This object updates whenever the URL changes, making it useful for triggering side effects (like analytics page views) or accessing URL details such as query parameters or passed state.

How to Use useLocation()
  To use the hook, you must first ensure that your component is rendered within the context of a BrowserRouter (or another Router type) in your application's component tree.

The location Object Properties
The location object returned by the hook is immutable and contains several useful properties:

  = pathname: A string representing the path of the URL (e.g., /products/123).

  = search: A string representing the URL's query parameters, starting with a ? (e.g., ?category=electronics&sort=price).

  = hash: A string representing the URL's hash portion, starting with a # (e.g., #section-2).

  = state: An object containing any state data that was passed to the route using the Link component or navigate function.

  = key: A unique key for the location, useful for specific navigation logic.

Accessing Query Parameters:
You can easily access and parse query parameters from the search property using the built-in URLSearchParams API.

import { useLocation } from 'react-router-dom';

function ProductList() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get('category');
  const page = queryParams.get('page');

  return (
    <div>
      <h1>Products in {category || 'all'} category</h1>
      <p>Current page: {page || '1'}</p>
    </div>
  );
}
*/

/* What is state in useLocation()?

👉 state is optional data passed when navigating between routes.
It is NOT React component state.
Think of it as a hidden backpack you can carry while moving from one page to another.

🧠 Simple Analogy

URL = what everyone can see
state = extra data passed silently, not shown in URL

🟢 Example WITHOUT state
navigate("/products");

Result: location.state === null

That’s why you’re seeing: state: null
✔ This is totally normal
✔ Nothing is broken

🟢 Example WITH state
1️⃣ Send state while navigating
  navigate("/products", {
    state: {
      from: "home",
      scrollToTop: true,
    },
  });

2️⃣ Read state on the target page
import { useLocation } from "react-router-dom";

const location = useLocation();
console.log(location.state);

Output:
  {
    from: "home",
    scrollToTop: true
}
*/

/*  object-based state is future-proof - One toggle controls ALL password fields => If one state affects more than one UI element differently → use an object.

  = One state should control one concern.
  = ❌ One boolean controlling multiple inputs
  = If you have: Password, Confirm Password, Old Password (later)
  = 👉 Clicking one eye icon opens all fields

  = Thats why use multiple useState for show or hide password => rewrite logic everywhere.

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  ------ Password field (login / signup / reset)
  {mode !== "forgot" && (
    <div className="relative">

      <input
        type={showPassword ? "text" : "password"}
      />

      <button
        onClick={() => setShowPassword((prev) => !prev)}
      >
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  )}

  ------ Confirm password field (reset)
  {mode === "reset" && (
    <div className="relative">

      <input
        type={showConfirmPassword ? "text" : "password"}
      />

      <button
        onClick={() => setShowConfirmPassword((prev) => !prev)}
      >
        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  )}


  -- Instead of multiple useState, use one object state (Boolean - Show or Hide Password). More scalable and cleaner when you have multiple password fields.

  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });

  -- Password field (login / signup / reset)
  {mode !== "forgot" && (
    <div className="relative">

      <input
        type={showPassword.password ? "text" : "password"}
      />

      <button
        onClick={() =>
          setShowPassword((prev) => ({
            ...prev,
            password: !prev.password,
          }))
        }
      >
        {showPassword.password ? (
          <EyeOff size={20} />
        ) : (
          <Eye size={20} />
        )}
      </button>
    </div>
  )}

  -- Confirm password field (reset) - Only Visible For Reset Mode
  {mode === "reset" && (
    <div className="relative">

      <input
        type={showPassword.confirmPassword ? "text" : "password"}
      />

      <button
        onClick={() =>
          setShowPassword((prev) => ({
            ...prev,
            confirmPassword: !prev.confirmPassword,
          }))
        }
      >
        {showPassword.confirmPassword ? (
          <EyeOff size={20} />
        ) : (
          <Eye size={20} />
        )}
      </button>
    </div>
  )}
*/

/*  <h2 className="text-2xl font-bold text-primary">
      {mode === "reset"
        ? "Reset Password"
        : mode === "signup"
        ? "Create Account"
        : mode === "forgot"
        ? "Forgot Password"
        : `Welcome Back ${authUser?.name ? `, ${authUser?.name}` : ""}`}
    </h2>
*/

/*  switch = handleSubmit

const handleSubmit = (e) => {
  e.preventDefault();

  switch (mode) {
    // =========================
    // SIGN UP
    // =========================
    case "signup": {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("password", formData.password);

      dispatch(register(data));
      break;
    }

    // =========================
    // SIGN IN
    // =========================
    case "signin": {
      const data = new FormData();
      data.append("email", formData.email);
      data.append("password", formData.password);

      dispatch(login(data));
      break;
    }

    // =========================
    // FORGOT PASSWORD
    // =========================
    case "forgot": {
      dispatch(forgotPassword({ email: formData.email })).then(() => {
        dispatch(toggleAuthPopup());
        setMode("signin");
      });
      break;
    }

    // =========================
    // RESET PASSWORD
    // =========================
    case "reset": {
      const token = location.pathname.split("/").pop();

      dispatch(
        resetPassword({
          token,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        })
      );
      break;
    }

    default:
      return;
  }
};


useEffect(() => {
  if (authUser) {
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    dispatch(toggleAuthPopup());
  }
}, [authUser, dispatch]);
*/
