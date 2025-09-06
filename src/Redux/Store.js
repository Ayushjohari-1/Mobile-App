// Import configureStore from Redux Toolkit to create the store
import { configureStore } from "@reduxjs/toolkit";

// Import the cart reducer from CartSlice
import cartReducer from "./Slices/CartSlice";

// Create the Redux store
const store = configureStore({
  reducer: {
    // Assign cartReducer to manage the "cart" state
    cart: cartReducer,
  },
});

// Export the store to use it in the entire app
export default store;
