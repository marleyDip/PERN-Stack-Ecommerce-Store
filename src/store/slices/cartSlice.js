import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart", // slice name

  // ----------- INITIAL STATE -----------
  initialState: {
    cart: [],
  },

  // ----------- REDUCERS -----------
  reducers: {
    // ===== Add to cart =====
    addToCart(state, action) {
      const { product, quantity } = action.payload; // Fixed

      //Find product exists or not
      const existingItem = state.cart.find(
        (item) => item.product.id === product.id
      );

      // If exists increase quantity, otherwise add product and quantity
      if (existingItem) {
        existingItem.quantity = quantity;
        // existingItem.quantity += quantity;
      } else {
        state.cart.push({ product, quantity });
      }
    },

    // ===== Remove item by ID from cart =====
    removeFromCart(state, action) {
      state.cart = state.cart.filter(
        (item) => item.product.id !== action.payload
      );
    },

    // ===== Update item quantity (set or increment) =====
    updateCartQuantity(state, action) {
      const { id, quantity } = action.payload;

      // Find which product exists
      const item = state.cart.find((item) => item.product.id === id);

      // If exists, increase or decrease quantity
      if (item) {
        item.quantity = quantity; // Set instead of add
      }
    },

    // ===== clear cart =====
    clearCart(state) {
      state.cart = [];
    },
  },
});

export const { addToCart, removeFromCart, updateCartQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
