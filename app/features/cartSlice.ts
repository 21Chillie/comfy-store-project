import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
import type { CartStateType, ProductCartType } from "~/types/cart.type";

const initialState: CartStateType = {
  cartItems: [],
  numItemsInCart: 0,
  cartTotal: 0,
  shipping: 500,
  tax: 0,
  orderTotal: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    cartStateFromLocal: () => {
      if (typeof window === "undefined") return;
      const localCart = window.localStorage.getItem("cart");

      if (localCart) {
        return JSON.parse(localCart) as CartStateType;
      }

      return initialState;
    },

    addItem: (state, action: PayloadAction<ProductCartType>) => {
      if (!action.payload.productColor) {
        toast.error("You must provide color variants");
        return;
      }

      const item = state.cartItems.find((i) => i.cartID === action.payload.cartID);

      if (item) {
        item.amount += action.payload.amount;
      } else {
        state.cartItems.push(action.payload);
      }

      state.numItemsInCart += action.payload.amount;
      state.cartTotal += action.payload.price * action.payload.amount;

      // Now you only call the calculateTotals reducer
      // Instead repeating all that code
      /*
      state.tax = 0.1 * state.cartTotal;
      state.orderTotal = state.cartTotal + state.tax + state.shipping;

      localStorage.setItem("cart", JSON.stringify(state));
      */

      cartSlice.caseReducers.calculateTotals(state);

      toast.success("Item added to cart");
    },
    clearCart: () => {
      localStorage.setItem("cart", JSON.stringify(initialState));
      return initialState;
    },
    removeItem: (state, action: PayloadAction<Pick<ProductCartType, "cartID">>) => {
      const { cartID } = action.payload;
      const product = state.cartItems.find((i) => i.cartID === cartID);

      if (product) {
        state.cartItems = state.cartItems.filter((i) => i.cartID !== cartID);
        state.numItemsInCart -= product.amount;
        state.cartTotal -= product.price * product.amount;
      }

      cartSlice.caseReducers.calculateTotals(state);

      toast.success("Item removed from cart");
    },
    editItem: (state, action: PayloadAction<Pick<ProductCartType, "cartID" | "amount">>) => {
      const { cartID, amount } = action.payload;
      const item = state.cartItems.find((i) => i.cartID === cartID);

      if (item) {
        state.numItemsInCart += amount - item.amount;
        state.cartTotal += item.price * (amount - item.amount);
        item.amount = amount;
      }

      cartSlice.caseReducers.calculateTotals(state);
    },

    calculateTotals: (state) => {
      state.tax = 0.1 * state.cartTotal;
      state.orderTotal = state.cartTotal + state.tax + state.shipping;

      localStorage.setItem("cart", JSON.stringify(state));
    },
  },
});

export const { addItem, clearCart, removeItem, editItem, cartStateFromLocal } = cartSlice.actions;

export default cartSlice.reducer;
