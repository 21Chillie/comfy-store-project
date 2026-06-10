import cartReducer from "@features/cartSlice";
import filterReducer from "@features/filterSlice";
import productsReducer from "@features/productsSlice";
import themeReducer from "@features/themeSlice";
import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import userReducer from "@features/userSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    products: productsReducer,
    filter: filterReducer,
    cart: cartReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
