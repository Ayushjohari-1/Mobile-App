import { createSlice } from "@reduxjs/toolkit";

// ✅ Helper: Calculates total cart price
const calculateTotal = (cartItems) =>
  Number(
    cartItems
      .reduce((acc, item) => acc + item.price * item.quantity, 0)
      .toFixed(2) // Keep 2 decimal points
  );

// ✅ Helper: Save data to localStorage
const saveToLocalStorage = (cartItems, total) => {
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
  localStorage.setItem("cartTotal", JSON.stringify(total));
};

// ✅ Initial state: Load from localStorage if available
const initialState = {
  cartItems: JSON.parse(localStorage.getItem("cartItems")) || [],
  total: JSON.parse(localStorage.getItem("cartTotal")) || 0,
};

// ✅ Create cart slice
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // ===== ADD TO CART =====
    addToCart: (state, action) => {
      const exists = state.cartItems.find(
        (item) => item.id === action.payload.id
      );
      if (exists) {
        alert("Already item added");
      } else {
        state.cartItems.push({ ...action.payload, quantity: 1 });
      }
      state.total = calculateTotal(state.cartItems);
      saveToLocalStorage(state.cartItems, state.total);
    },

    // ===== QUANTITY +1 =====
    plus: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
      state.total = calculateTotal(state.cartItems);
      saveToLocalStorage(state.cartItems, state.total);
    },

    // ===== QUANTITY -1 =====
    minus: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
      state.total = calculateTotal(state.cartItems);
      saveToLocalStorage(state.cartItems, state.total);
    },

    // ===== REMOVE ITEM =====
    remove: (state, action) => {
      state.cartItems = state.cartItems.filter((i) => i.id !== action.payload);
      state.total = calculateTotal(state.cartItems);
      saveToLocalStorage(state.cartItems, state.total);
    },

    // ===== CLEAR CART =====
    clearCart: (state) => {
      state.cartItems = [];
      state.total = 0;
      saveToLocalStorage(state.cartItems, state.total);
    },

    // ===== PAYMENT SUCCESS =====
    paymentSuccess: (state) => {
      alert("Payment Successful! 🎉");
      state.cartItems = [];
      state.total = 0;
      saveToLocalStorage(state.cartItems, state.total);
    },
  },
});

// Export actions
export const { addToCart, plus, minus, remove, clearCart, paymentSuccess } =
  cartSlice.actions;

// Export reducer
export default cartSlice.reducer;
