import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { FilterParamsType } from "~/types/productFilter.type";

const initialState: FilterParamsType = {
  search: "",
  category: "all",
  company: "all",
  order: "a-z",
  price: 100000,
  shipping: false,
  page: 1,
};

export const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    clearFilter: (state) => {
      return initialState;
    },

    setSearch: (state, action: PayloadAction<FilterParamsType["search"]>) => {
      state.search = action.payload;
    },

    setCategory: (state, action: PayloadAction<FilterParamsType["category"]>) => {
      state.category = action.payload;
    },

    setCompany: (state, action: PayloadAction<FilterParamsType["company"]>) => {
      state.company = action.payload;
    },

    setOrder: (state, action: PayloadAction<FilterParamsType["order"]>) => {
      state.order = action.payload;
    },

    setPrice: (state, action: PayloadAction<FilterParamsType["price"]>) => {
      state.price = action.payload;
    },

    setShipping: (state) => {
      state.shipping = !state.shipping;
    },
  },
});

export const { clearFilter, setSearch, setCategory, setCompany, setOrder, setPrice, setShipping } =
  filterSlice.actions;
export default filterSlice.reducer;
