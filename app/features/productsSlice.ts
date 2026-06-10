import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ProductsStateType = {
  productView: "grid" | "list";
};

const initialState: ProductsStateType = {
  productView: "grid",
};

export const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProductView: (state, action: PayloadAction<(typeof initialState)["productView"]>) => {
      state.productView = action.payload;
    },
  },
});

export const { setProductView } = productsSlice.actions;
export default productsSlice.reducer;
