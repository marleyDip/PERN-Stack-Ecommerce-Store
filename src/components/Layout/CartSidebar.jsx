import { X, Plus, Minus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  updateCartQuantity,
} from "../../store/slices/cartSlice";
import { toggleCart } from "../../store/slices/popupSlice";

const CartSidebar = () => {
  const dispatch = useDispatch();

  const { isCartOpen } = useSelector((state) => state.popup);
  const { cart } = useSelector((state) => state.cart);
  //console.log(cart);

  // ========================
  // Update Quantity Function
  // ========================
  const updateQuantity = (id, quantity, stock) => {
    // No stock → remove or block
    // if (stock === 0) {
    //   dispatch(removeFromCart(id));
    //   return;
    // }

    // // Quantity <= 0 → remove
    // if (quantity <= 0) {
    //   dispatch(removeFromCart(id));
    //   return;
    // }

    // Quantity exceeds stock → clamp to stock
    if (quantity > stock) {
      dispatch(updateCartQuantity({ id, quantity: stock }));
      return;
    }

    // Valid update
    dispatch(updateCartQuantity({ id, quantity }));
  };

  // =======================
  // Total Price of the Cart
  // =======================
  let total = 0;
  // console.log("cart is ", cart);
  if (cart) {
    total = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
  }

  // If popup closed → don't render
  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => dispatch(toggleCart())}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-80 sm:w-96 z-50 glass-panel animate-slide-in-right overflow-y-auto">
        {/* Header & Close Icon Button */}
        <div className="flex items-center justify-between py-4 sm:py-6 border-b border-[hsla(var(--glass-border))]">
          <h2 className="text-xl font-semibold text-accent-foreground dark:text-primary">
            Shopping Cart
          </h2>

          <button
            onClick={() => dispatch(toggleCart())}
            className="p-2 rounded-lg glass-card hover:glow-on-hover animate-smooth group"
          >
            <X className="w-5 h-5 text-accent-foreground dark:text-primary group-hover:rotate-180 group-hover:scale-110 active:scale-95 transition-transform duration-200" />
          </button>
        </div>

        {/* Body */}
        <div className="px-0 py-4 sm:py-6">
          {cart && cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="font-semibold text-black dark:text-primary">
                Your cart is empty.
              </p>

              <Link
                to={"/products"}
                onClick={() => dispatch(toggleCart())}
                className="inline-block mt-4 px-6 py-2 gradient-primary text-primary-foreground rounded-lg hover:glow-on-hover animate-smooth animate-border"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <>
              {/* Cart Items Details */}
              <div className="space-y-4 mb-6">
                {cart &&
                  cart.map((item) => {
                    //Inside your component
                    const maxStock = item.product.stock; // total stock

                    //remaining stock after quantity selection
                    const remainingStock = maxStock - item.quantity;

                    // ===========================
                    // Function to get stock title
                    // ===========================
                    const getStockTitle = () => {
                      if (maxStock === 0 || remainingStock === 0) {
                        return "Out of Stock";
                      }
                      if (remainingStock <= 5) {
                        return `Hurry! Only ${remainingStock} left`;
                      }
                      return `${remainingStock} in Stock`; // show original total stock initially
                    };

                    return (
                      <div key={item.product.id} className="glass-card p-4">
                        <div className="flex items-start space-x-4">
                          {/* Product Image */}
                          <img
                            src={
                              item.product.images?.[0]?.url ||
                              "productNoImage.png"
                            }
                            alt={item.product.name}
                            className="w-[88px] h-[88px] object-cover rounded-lg"
                          />

                          {/* flex-1 makes an item flexible so it fills leftover space.
                          -- flex: 1 1 0%; Grow, Shrink, Start at 0 width*/}
                          {/* Product Name, Price, Quantity Control, Stock Status */}
                          <div className="flex-1 min-w-0">
                            {/* Product Name */}
                            <h3 className="font-semibold text-foreground truncate">
                              {item.product.name}
                            </h3>

                            {/* Product Price */}
                            <p className="font-semibold">
                              {item.quantity > 1
                                ? `${Number(item.product.price).toLocaleString(
                                    "en-BD",
                                  )} X ${item.quantity} = ${(
                                    Number(item.product.price) * item.quantity
                                  ).toLocaleString("en-BD")}`
                                : `${Number(item.product.price).toLocaleString(
                                    "en-BD",
                                    {
                                      style: "currency",
                                      currency: "BDT",
                                    },
                                  )}`}
                            </p>

                            {/* Quantity Controls & Delete Button */}
                            <div className="flex items-center space-x-2 mt-2">
                              {/* Decrease Quantity Button */}
                              <button
                                disabled={item.quantity <= 1}
                                onClick={() => {
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1,
                                    item.product.stock,
                                  );
                                }}
                                className="p-1 rounded glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <Minus className="w-4 h-4" />
                              </button>

                              {/* Product Quantity */}
                              <span className="w-8 text-center font-semibold">
                                {item.quantity}
                              </span>

                              {/* Increase Quantity Button */}
                              <button
                                disabled={item.quantity >= item.product.stock}
                                onClick={() => {
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1,
                                    item.product.stock,
                                  );
                                }}
                                className="p-1 rounded glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                <Plus className="w-4 h-4" />
                              </button>

                              {/* Delete Product Button */}
                              <button
                                className="p-1 rounded glass-card hover:glow-on-hover animate-smooth ml-2 text-destructive"
                                onClick={() => {
                                  dispatch(removeFromCart(item.product.id));
                                }}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            {/* Product Stock Status */}
                            <h2
                              className={`mt-1 font-semibold transition-colors duration-300 ${
                                remainingStock === 0 || maxStock === 0
                                  ? "text-red-200"
                                  : remainingStock <= 5
                                    ? "text-yellow-300"
                                    : "text-green-200"
                              }`}
                            >
                              {getStockTitle()}
                            </h2>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* Product Total Price & Checkout Button  */}
              <div className="pt-4 border-t border-[hsla(var(glass-border))]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold">Total</span>

                  <span className="text-xl font-bold">
                    {total.toLocaleString("en-BD", {
                      style: "currency",
                      currency: "BDT",
                    })}
                  </span>
                </div>

                <Link
                  to={"/cart"}
                  onClick={() => dispatch(toggleCart())}
                  className="w-full py-3 block text-center font-semibold gradient-primary text-primary-foreground rounded-lg hover:glow-on-hover animate-smooth animate-border"
                >
                  View Cart & Checkout
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;

/* const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateCartQuantity({ id, quantity }));
    }
  };

  <span className="text-xl font-bold">
    BDT {total.toFixed(2)}
  </span>

  <span className="text-xl font-bold">
    BDT {Number(total.toFixed(2)).toLocaleString("en-BD")}
  </span>
*/
