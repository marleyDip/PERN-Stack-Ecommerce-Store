import { ArrowLeft, Check } from "lucide-react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/Error animation.json";

import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { placeOrder } from "../store/slices/orderSlice";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import PaymentForm from "../components/PaymentForm";
import { states } from "../data/data";
import AppHelmet from "../components/AppHelmet";
import { buildSEO } from "../utils/seo";
import MobileSelect from "../components/common/MobileSelect";

const Payment = () => {
  const dispatch = useDispatch();
  const navigateTo = useNavigate();
  const location = useLocation();

  const { authUser } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);
  const { orderStep } = useSelector((state) => state.order);

  const [stripePromise, setStripePromise] = useState(null);

  // ============
  //  Load Stripe
  // ============
  useEffect(() => {
    loadStripe(
      "pk_test_51QFzgGCSMWwyOh0D7dtcpPsJMa44Loca4bu7X2og9O2NiPHgc2weAaeOOAYz6B3RL8dVer82ZMOisegrBIisbVZ100OrODOqZH",
    )
      .then((stripe) => setStripePromise(stripe))
      .catch((err) => console.log(err));
  }, []);

  // =================
  //  Shipping Details
  // =================
  const [shippingDetails, setShippingDetails] = useState({
    fullName: "",
    state: "",
    phone: "",
    address: "",
    city: "",
    zipcode: "",
    country: "Bangladesh",
  });

  // =================
  //  Calculate Totals
  // =================
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  // ====================================
  // Tax: 8%, Shipping: 50 if total < 500
  // ====================================
  let totalWithTax = total + total * 0.08;
  if (total < 500) {
    totalWithTax += 50;
  }

  // ===================
  //  Handle Place Order
  // ===================
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("full_name", shippingDetails.fullName);
    formData.append("state", shippingDetails.state);
    formData.append("city", shippingDetails.city);
    formData.append("country", shippingDetails.country);
    formData.append("address", shippingDetails.address);
    formData.append("pincode", shippingDetails.zipcode);
    formData.append("phone", shippingDetails.phone);

    formData.append("orderedItems", JSON.stringify(cart));

    dispatch(placeOrder(formData));
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [orderStep]);

  // ==================
  //  Cart Length Empty
  // ==================
  if (cart.length === 0) {
    return (
      <div className="relative min-h-screen py-20">
        <div className="absolute top-[54%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
          <div className="text-center glass-panel max-w-xs sm:max-w-xl mx-auto flex flex-col items-center">
            {/* Animation */}
            <Lottie
              animationData={loadingAnimation}
              loop
              className="w-60 h-60 sm:w-80 sm:h-80"
            />

            {/* Error Text */}
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              No Items in Cart.
            </h1>
            <p className="text-base sm:text-lg font-semibold text-muted-foreground mb-8">
              Add some items to your cart before processing to checkout.
            </p>

            {/* Action Button */}
            <Link
              to={"/products"}
              className="inline-flex items-center space-x-2 px-6 py-3 mb-4 rounded-lg text-primary-foreground text-base sm:text-lg font-semibold gradient-primary2 hover:glow-on-hover animate-border animate-smooth"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!authUser) return navigateTo("/products");

  // =============
  // SEO & OG tags
  // =============
  const seo = buildSEO({
    type: "payment",
  });

  return (
    <>
      {/* SEO & OG tags  */}
      <AppHelmet key={location.pathname} {...seo} />

      {/* Payment Content */}
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4 py-8 md:py-16">
          <div className="max-w-4xl mx-auto">
            {/* ===== Header ===== */}
            <div className="flex items-center space-x-4 mb-8">
              <Link
                to={"/cart"}
                className="p-2 glass-card hover:glow-on-hover animate-smooth hover:-translate-x-0.5 transition-transform duration-200"
              >
                <ArrowLeft className="w-5 h-5 text-primary" />
              </Link>
            </div>

            {/* ===== Progress Steps ===== */}
            <div className="flex items-center justify-center mb-12">
              <div className="flex items-center space-x-4">
                {/* Step 1 */}
                <div
                  className={`flex items-center space-x-2 ${
                    orderStep >= 1 ? "text-primary" : "text-primary-foreground"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      orderStep >= 1
                        ? "gradient-primary text-primary-foreground"
                        : "bg-secondary"
                    }`}
                  >
                    {orderStep > 1 ? <Check className="w-5 h-5" /> : "1"}
                  </div>

                  <span className="font-bold">Details</span>
                </div>

                <div
                  className={`w-12 h-1 ${
                    orderStep >= 2 ? "bg-primary" : "bg-border "
                  }`}
                />

                {/* Step 2 */}
                <div
                  className={`flex items-center space-x-2 ${
                    orderStep >= 2 ? "text-primary" : "text-primary-foreground"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      orderStep >= 2
                        ? "gradient-primary text-primary-foreground"
                        : "bg-secondary"
                    }`}
                  >
                    2
                  </div>

                  <span className="font-bold">Payment</span>
                </div>
              </div>
            </div>

            {/* ===== Main Content ===== */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* ===== Form Section ===== */}
              <div className="lg:col-span-2">
                {orderStep === 1 ? (
                  /* Step 1: User Details */
                  <form
                    onSubmit={handlePlaceOrder}
                    className="glass-panel sticky top-24"
                  >
                    <h2 className="text-xl font-semibold text-foreground mb-6">
                      Shipping Information
                    </h2>

                    {/* Full Name */}
                    <div className="mb-6">
                      <div>
                        <label
                          htmlFor="fullname"
                          className="block text-sm font-medium text-foreground mb-2"
                        >
                          Full Name{" "}
                          <span className="text-red-500 text-lg font-medium">
                            *
                          </span>
                        </label>

                        <input
                          id="fullname"
                          type="text"
                          placeholder="Enter Your Full Name"
                          value={shippingDetails.fullName}
                          onChange={(e) => {
                            setShippingDetails({
                              ...shippingDetails,
                              fullName: e.target.value,
                            });
                          }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-sm placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/40 hover:border-primary transition-colors"
                          required
                        />
                      </div>
                    </div>

                    {/* State, Phone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {/* State */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          State{" "}
                          <span className="text-red-500 text-lg font-medium">
                            *
                          </span>
                        </label>

                        <MobileSelect
                          options={states}
                          selected={
                            shippingDetails.state ? [shippingDetails.state] : []
                          }
                          placeholder="Select your state"
                          multiple={false}
                          onChange={(selected) => {
                            setShippingDetails({
                              ...shippingDetails,
                              state: selected[0] || "",
                            });
                          }}
                        />

                        {/* <select
                          id="state"
                          value={shippingDetails.state}
                          onChange={(e) => {
                            setShippingDetails({
                              ...shippingDetails,
                              state: e.target.value,
                            });
                          }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 hover:border-primary transition-colors"
                        >
                          <option value="">Select your state</option>

                          {states.map((state) => (
                            <option key={state} value={state.toLowerCase()}>
                              {state}
                            </option>
                          ))}
                        </select> */}
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-foreground mb-2"
                        >
                          Phone{" "}
                          <span className="text-red-500 text-lg font-medium">
                            *
                          </span>
                        </label>

                        <input
                          id="phone"
                          type="tel"
                          placeholder="Enter Your Number"
                          value={shippingDetails.phone}
                          onChange={(e) => {
                            setShippingDetails({
                              ...shippingDetails,
                              phone: e.target.value,
                            });
                          }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-stone-400 placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 hover:border-primary transition-colors"
                          required
                        />
                      </div>
                    </div>

                    {/* Address */}
                    <div className="mb-4">
                      <div>
                        <label
                          htmlFor="address"
                          className="block text-sm font-medium text-foreground mb-2"
                        >
                          Address{" "}
                          <span className="text-red-500 text-lg font-medium">
                            *
                          </span>
                        </label>

                        <input
                          id="address"
                          type="text"
                          placeholder="Enter Your Full Address"
                          value={shippingDetails.address}
                          onChange={(e) => {
                            setShippingDetails({
                              ...shippingDetails,
                              address: e.target.value,
                            });
                          }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-stone-400 placeholder:text-sm  focus:outline-none focus:ring-2 focus:ring-primary/40 hover:border-primary transition-colors"
                          required
                        />
                      </div>
                    </div>

                    {/* City, Zip Code, Country */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      {/* City */}
                      <div>
                        <label
                          htmlFor="city"
                          className="block text-sm font-medium text-foreground mb-2"
                        >
                          City{" "}
                          <span className="text-red-500 text-lg font-medium">
                            *
                          </span>
                        </label>

                        <input
                          id="city"
                          type="text"
                          placeholder="Enter Your City"
                          value={shippingDetails.city}
                          onChange={(e) => {
                            setShippingDetails({
                              ...shippingDetails,
                              city: e.target.value,
                            });
                          }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-stone-400 placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 hover:border-primary transition-colors"
                          required
                        />
                      </div>

                      {/* Zip Code */}
                      <div>
                        <label
                          htmlFor="zipcode"
                          className="block text-sm font-medium text-foreground mb-2"
                        >
                          Zip Code{" "}
                          <span className="text-red-500 text-lg font-medium">
                            *
                          </span>
                        </label>

                        <input
                          id="zipcode"
                          type="text"
                          placeholder="Enter Your Zip Code"
                          value={shippingDetails.zipcode}
                          onChange={(e) => {
                            setShippingDetails({
                              ...shippingDetails,
                              zipcode: e.target.value,
                            });
                          }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-stone-400 placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 hover:border-primary transition-colors"
                          required
                        />
                      </div>

                      {/* Country */}
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Country{" "}
                          <span className="text-red-500 text-lg font-medium">
                            *
                          </span>
                        </label>

                        <MobileSelect
                          options={["bangladesh"]}
                          selected={
                            shippingDetails.country
                              ? [shippingDetails.country]
                              : []
                          }
                          placeholder="Select your country"
                          multiple={false}
                          onChange={(selected) => {
                            setShippingDetails({
                              ...shippingDetails,
                              country: selected[0] || "",
                            });
                          }}
                        />

                        {/* <select
                          id="country"
                          value={shippingDetails.country}
                          onChange={(e) => {
                            setShippingDetails({
                              ...shippingDetails,
                              country: e.target.value,
                            });
                          }}
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 hover:border-primary transition-colors"
                        >
                          <option value="" disabled>
                            Select your country
                          </option>
                          <option value="bangladesh">Bangladesh</option>
                        </select> */}
                      </div>
                    </div>

                    {/* Button */}
                    <button
                      type="submit"
                      className="w-full py-3 gradient-primary text-primary-foreground font-bold rounded-lg hover:glow-on-hover animate-smooth"
                    >
                      Continue to Payment
                    </button>
                  </form>
                ) : (
                  <>
                    <Elements stripe={stripePromise}>
                      <PaymentForm />
                    </Elements>
                  </>
                )}
              </div>

              {/* ===== Order Summary ===== */}
              <div className="lg:col-span-1">
                <div className="glass-panel sticky top-24">
                  <h2 className="text-xl font-semibold text-foreground mb-2">
                    Order Summary
                  </h2>

                  {/* Product Details */}
                  <div className="space-y-4 mb-8">
                    {cart.map((item) => {
                      return (
                        <div
                          key={item.product.id}
                          className="flex items-center space-x-3"
                        >
                          <img
                            src={
                              item.product.images?.[0]?.url ||
                              "productNoImage2.png"
                            }
                            alt={item.product.name}
                            className="w-12 h-12 object-cover rounded"
                          />

                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              {item.product.name}
                            </p>
                            <p className="text-xs text-muted-foreground font-semibold">
                              Qty: {item.quantity}
                            </p>
                          </div>

                          <p className="text-sm font-semibold ">
                            {Number(
                              item.product.price * item.quantity,
                            ).toLocaleString("en-BD", {
                              style: "currency",
                              currency: "bdt",
                            })}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* ===== Product Price ===== */}
                  <div className="space-y-2 border-t border-[hsla(var(--glass-border))]">
                    {/* Subtotal */}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>
                        {Number(total).toLocaleString("en-BD", {
                          style: "currency",
                          currency: "bdt",
                        })}
                      </span>
                    </div>

                    {/* Shipping */}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-green-500">
                        {totalWithTax >= 500
                          ? "Free"
                          : Number("50").toLocaleString("en-BD", {
                              style: "currency",
                              currency: "bdt",
                            })}
                      </span>
                    </div>

                    {/* Tax */}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax</span>
                      <span>
                        {Number(total * 0.08).toLocaleString("en-BD", {
                          style: "currency",
                          currency: "bdt",
                        })}
                      </span>
                    </div>

                    {/* Total (subtotal, Tax, shipping fee)  */}
                    <div className="flex items-center justify-between font-semibold text-lg pt-2 border-t border-[hsla(var(--glass-border))]">
                      <span>Total</span>
                      <span className="text-primary">
                        {Number(totalWithTax).toLocaleString("en-BD", {
                          style: "currency",
                          currency: "bdt",
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Payment;

/* <div className="mb-6">
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">
        Full Name *
      </label>

      <input
        type="text"
        value={shippingDetails.fullName}
        onChange={(e) => {
          setShippingDetails({
            ...shippingDetails,
            fullName: e.target.value,
          });
        }}
        className="w-full px-4 py-3 bg-secondary border border-border rounded-lg text-foreground"
        required
      />
    </div>
  </div>
*/

/* React Hook "useState" is called conditionally
React Hooks must be called in the exact same order in every component render.
Did you accidentally call a React Hook after an early return?

What this REALLY means
React requires that Hooks (useState, useEffect, etc.) are called in the same order on every render.
You cannot do this:
  Call hooks inside if
  Call hooks after return
  Call hooks inside loops
  Call hooks inside functions

The MOST COMMON mistake (your case)
You likely have something like this:

  if (!product) {
    return <NotFound />;
  }
  const [quantity, setQuantity] = useState(0); // ERROR

Why this breaks:
  When product is null → React returns early
  useState is never called
  Next render, product exists → useState is called
  Hook order changes → React crashes

The ONLY correct way
✔ Always call hooks at the TOP of the component

  const [quantity, setQuantity] = useState(0);
  if (!product) {
    return <NotFound />;
  }

✔ Hook order is preserved
✔ React is happy
✔ No errors

Other invalid examples
  if (condition) {
    useState(); // never allowed
  }

  function handleClick() {
    useState(); // never allowed
  }

  for (...) {
    useEffect(); // never allowed
  }

Valid Hook Rules (memorize this)
  Hooks must be called
  At the top level
  In the same order
  On every render

Your ProductDetail case (correct structure)
  const ProductDetail = () => {

    const [quantity, setQuantity] = useState(0);
    const product = useSelector(...);

    if (!product) {
      return <NotFound />;
    }

    // rest of JSX
  };

TL;DR (one-line rule)
  Never put useState, useEffect, or any hook after an if, return, loop, or function
*/

/* useEffect(() => {
    if (orderStep > 1) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [orderStep]);

✔ Runs every time orderStep changes
✔ Logic stays clear
✔ Predictable behavior

Why NOT to use expressions in dependencies
[orderStep > 1] // avoid this

Because React compares:
  false → false  no rerun
  true → true    no rerun

Even if orderStep changed internally.

Why this is wrong -
  orderStep > 1 is a boolean (true or false)
  useEffect will only re-run when that boolean changes
  If orderStep goes 2 → 3 → 4, the boolean stays true
  → effect will NOT run again

When your original version would work (rare case)

Your original code only works if you want:
  Scroll only once when crossing step 1 → 2
  But for checkout flows, this is not ideal.

Final Verdict
  ✔ Always put the state variable itself in dependencies
  ✔ Put conditions inside the effect

Best Practice Pattern
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [orderStep]);


or with condition:
  useEffect(() => {
    if (orderStep !== 1) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [orderStep]);

*/
