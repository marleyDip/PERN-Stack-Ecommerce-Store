import { Plus, Minus, Trash2, ArrowLeft } from "lucide-react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/Error animation.json";

import { Link, useLocation } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateCartQuantity } from "../store/slices/cartSlice";

import AppHelmet from "../components/AppHelmet";
import { buildSEO } from "../utils/seo";

const Cart = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const { cart } = useSelector((state) => state.cart);
  //console.log("The Cart are -", cart);
  const { authUser } = useSelector((state) => state.auth);

  // ========================================
  // Product Update Quantity by Product Stock
  // ========================================
  const updateQuantity = (id, quantity, stock) => {
    // Quantity exceeds stock → clamp to stock
    if (quantity > stock) {
      dispatch(updateCartQuantity({ id, quantity: stock }));
      return;
    }

    // Valid update
    dispatch(updateCartQuantity({ id, quantity }));
  };

  // ============================
  // Cart All Product Total Price
  // ============================
  let total = 0;
  if (cart) {
    total = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
  }

  let totalWithTax = total + total * 0.08;
  if (total < 500) {
    totalWithTax += 50;
  }

  // ===============================
  // Cart All Product Total Quantity
  // ===============================
  let cartItemsCount = 0;
  if (cart) {
    cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  }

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
              Your Cart is Empty.
            </h1>
            <p className="text-base sm:text-lg font-semibold text-muted-foreground mb-8">
              Looks like you have not added any items to your cart yet.
            </p>

            {/* Action Button */}
            <Link
              to={"/products"}
              className="group inline-flex items-center space-x-2 px-6 py-3 mb-4 rounded-lg text-primary-foreground text-base sm:text-lg font-semibold gradient-primary2 hover:glow-on-hover animate-border animate-smooth"
            >
              <span>Continue Shopping</span>
              <ArrowLeft className="w-5 h-5 opacity-70 group-hover:opacity-100 group-hover:rotate-180 group-hover:translate-x-0.5 group-hover:scale-105 transition-all duration-200" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // =============
  // SEO & OG tags
  // =============
  const seo = buildSEO({
    type: "cart",
  });

  return (
    <>
      {/* ===== SEO & OG tags ===== */}
      <AppHelmet key={location.pathname} {...seo} />

      {/* Cart Content */}
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4 py-8 sm:py-16">
          {/* ===== Header ===== */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Shopping Cart
            </h1>

            <p className="text-muted-foreground font-semibold">
              {cartItemsCount} item{cartItemsCount !== 1 ? "s" : ""} in your
              cart
            </p>
          </div>

          {/* ===== Product Details & Order Summary ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* ===== Product Details ===== */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => {
                //Inside your component
                const maxStock = item.product.stock; // total stock

                //remaining stock after quantity selection
                const remainingStock = maxStock - item.quantity;

                // ====================
                // Product Stock Status
                // ====================
                const getStockTitle = () => {
                  if (maxStock === 0 || remainingStock === 0) {
                    return "Out of Stock";
                  }
                  if (remainingStock <= 5) {
                    return `Only ${remainingStock} left`;
                  }
                  return `${remainingStock} in Stock`; // show original total stock initially
                };

                return (
                  <div key={item.product.id} className="glass-card p-6">
                    <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6">
                      {/* Product Image */}
                      <Link
                        to={`/product/${item.product.id}`}
                        className="flex-shrink-0"
                      >
                        <img
                          src={
                            item.product.images?.[0]?.url ||
                            "productNoImage2.png"
                          }
                          alt={item.product.name}
                          className="w-24 h-24 object-cover rounded-lg shadow-md hover:scale-105 active:scale-95 transition-transform duration-300"
                        />
                      </Link>

                      {/* ===== Product Name, Category, Price ===== */}
                      <div className="flex-1 min-w-0">
                        {/* Product Name */}
                        <Link
                          to={`/product/${item.product.id}`}
                          className="block hover:text-primary transition-colors"
                        >
                          <h3 className="text-lg font-semibold text-foreground mb-1 truncate">
                            {item.product.name}
                          </h3>
                        </Link>

                        {/* Product Category */}
                        <p className="text-muted-foreground text-sm font-semibold mb-2 truncate">
                          Category: {item.product.category}
                        </p>

                        {/* Product Price */}
                        <div className="flex items-center justify-between">
                          {/* Product Base Price */}
                          <span className="hidden md:block text-xl font-bold text-primary">
                            {Number(item.product.price).toLocaleString(
                              "en-BD",
                              {
                                style: "currency",
                                currency: "BDT",
                              },
                            )}
                          </span>

                          {/* Product Base Price X Product Quantity */}
                          <span className="md:hidden text-lg font-bold text-primary">
                            {item.quantity > 1
                              ? `${Number(item.product.price).toLocaleString(
                                  "en-BD",
                                )} X ${item.quantity}`
                              : `${Number(item.product.price).toLocaleString(
                                  "en-BD",
                                  {
                                    style: "currency",
                                    currency: "BDT",
                                  },
                                )}`}
                          </span>

                          {/* Product Total Price */}
                          <div className="md:hidden">
                            <p className="text-lg font-bold text-lime-600 dark:text-lime-400">
                              {item.quantity > 1
                                ? `${Number(
                                    item.product.price * item.quantity,
                                  ).toLocaleString("en-BD", {
                                    style: "currency",
                                    currency: "BDT",
                                  })}`
                                : ""}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* ===== Product Stock, Quantity Controls, Delete, Total Price ===== */}
                      <div className="flex items-center space-x-4">
                        {/* Product Stock */}
                        <p
                          className={`font-semibold transition-colors duration-300 ${
                            remainingStock === 0 || maxStock === 0
                              ? "text-red-500"
                              : remainingStock <= 5
                                ? "text-yellow-600"
                                : "text-green-500"
                          }`}
                        >
                          {getStockTitle()}
                        </p>

                        {/* ===== Decrease, Quantity, Increase ===== */}
                        <div className="flex items-center space-x-2">
                          {/* Decrease Quantity Button */}
                          <button
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1,
                                item.product.stock,
                              )
                            }
                            className="glass-card p-2 hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Minus className="w-4 h-4" />
                          </button>

                          {/* Product Quantity */}
                          <span className="w-12 text-center font-semibold text-lg">
                            {item.quantity}
                          </span>

                          {/* Increase Quantity Button */}
                          <button
                            disabled={item.quantity >= item.product.stock}
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1,
                                item.product.stock,
                              )
                            }
                            className="glass-card p-2 hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Product Delete */}
                        <button
                          onClick={() =>
                            dispatch(removeFromCart(item.product.id))
                          }
                          className="p-2 glass-card hover:glow-on-hover animate-smooth text-destructive group"
                        >
                          <Trash2 className="w-4 h-4 group-hover:dark:text-red-600" />
                        </button>

                        {/* Product Total Price */}
                        <div className="text-right hidden md:block">
                          <p className="text-lg font-bold text-foreground">
                            {Number(
                              item.product.price * item.quantity,
                            ).toLocaleString("en-BD", {
                              style: "currency",
                              currency: "BDT",
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ===== Order Summary ===== */}
            <div className="lg:col-span-1">
              <div className="glass-panel sticky top-24">
                <h2 className="text-xl font-semibold text-foreground mb-6">
                  Order Summary
                </h2>

                {/* ===== Total Items, Shipping Fee, Tax, Total Price ===== */}
                <div className="space-y-4 mb-6">
                  {/* Total Items */}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground font-medium">
                      Subtotal ({cartItemsCount} items)
                    </span>

                    <span className="font-semibold">
                      {Number(total).toLocaleString("en-BD", {
                        style: "currency",
                        currency: "BDT",
                      })}
                    </span>
                  </div>

                  {/* Shipping Fee */}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground font-medium">
                      Shipping
                    </span>

                    <span className="font-semibold text-green-500">
                      {total >= 500
                        ? "Free"
                        : Number("50").toLocaleString("en-BD", {
                            style: "currency",
                            currency: "bdt",
                          })}
                    </span>
                  </div>

                  {/* Tax */}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground font-medium">
                      Tax
                    </span>

                    <span className="font-semibold">
                      {Number(total * 0.08).toLocaleString("en-BD", {
                        style: "currency",
                        currency: "BDT",
                      })}
                    </span>
                  </div>

                  {/* Total Price */}
                  <div className="border-t border-hsla(var(--glass-border)) pt-4">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold">Total</span>

                      <span className="font-medium">
                        {Number(totalWithTax).toLocaleString("en-BD", {
                          style: "currency",
                          currency: "BDT",
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Payment, Continue Shopping Button */}
                {authUser && (
                  <Link
                    to={"/payment"}
                    className="w-full block mb-4 py-4 gradient-primary2 text-center text-primary-foreground font-semibold rounded-lg hover:glow-on-hover animate-smooth animate-border"
                  >
                    Proceed to Checkout
                  </Link>
                )}

                <Link
                  to={"/products"}
                  className="w-full block mb-4 py-4 bg-secondary text-center text-foreground font-semibold rounded-lg border-border hover:bg-accent hover:glow-on-hover animate-smooth"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;

/* Product Increase, Add to Cart, Decrease
  <div className="flex items-center space-x-2">
    <button
      disabled={item.quantity <= 1}
      onClick={() => {
        if (item.quantity > 1) {
          dispatch(
            updateCartQuantity({
              id: item.product.id,
              quantity: item.quantity - 1,
            })
          );
        }
      }}
      className="glass-card p-2 hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Minus className="w-4 h-4" />
    </button>

    <span className="w-12 text-center font-semibold text-lg">
      {item.quantity}
    </span>

    <button
      onClick={() => {
        if (item.quantity >= 1) {
          dispatch(
            updateCartQuantity({
              id: item.product.id,
              quantity: item.quantity + 1,
            })
          );
        }
      }}
      className="glass-card p-2 hover:glow-on-hover animate-smooth"
    >
      <Plus className="w-4 h-4" />
    </button>
  </div>
*/

/* Add to Cart & Delete

  <div className="flex flex-col md:flex-row">
    <div className="flex items-center space-x-4 mb-3 md:mb-0">
      <div className="flex items-center space-x-2">
        <button>
          <Minus className="w-4 h-4" />
        </button>

        <span className="w-12 text-center font-semibold text-lg">
          {item.quantity}
        </span>

        <button>
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <button>
        <Trash2 className="w-4 h-4 group-hover:dark:text-red-600" />
      </button>

      <div className="text-right hidden md:block">
        <p className="text-lg font-bold text-foreground">
          {Number(
            item.product.price * item.quantity
          ).toLocaleString("en-BD", {
            style: "currency",
            currency: "BDT",
          })}
        </p>
      </div>
    </div>

    <div className="md:hidden">
      <p className="text-lg font-bold text-foreground">
        {Number(
          item.product.price * item.quantity
        ).toLocaleString("en-BD", {
          style: "currency",
          currency: "BDT",
        })}
      </p>
    </div>
  </div>
*/

/* position: sticky;

  = The element scrolls normally at first
  = When it reaches a certain position, it sticks there while scrolling

top-24
  top: 6rem;   24 × 0.25rem
  = The element will stick 6rem from the top of the viewport

Useful when you have a fixed navbar/header

Combined meaning
  <div class="sticky top-24">
“This element will stick to the page when scrolling, and stay 6rem below the top of the screen.”

Example use case
Sidebar that stays visible
  <div className="sticky top-24">
    <Filters />
  </div>

  = Scroll page
  = Sidebar sticks below a navbar
  = Doesn’t overlap header

Common reasons sticky doesn’t work
If it’s not working, check these:

  Parent has overflow-hidden, overflow-auto, or overflow-scroll
  Parent height is too small
  You forgot top-*
  Element is inside a flex container without enough height

Fix:
  <div class="relative">
    <div class="sticky top-24">...</div>
  </div>
*/
