import api from "@config/axios";
import type { ProductsResponse } from "~/types/product.type";
import type { FilterParamsType } from "~/types/productFilter.type";

const productService = {
  getAll: async () => {
    const response = await api.get<ProductsResponse>("/products");
    return response.data;
  },
  getProductById: async (id: string) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  getProductWithFilter: async (params?: FilterParamsType) => {
    const response = await api.get<ProductsResponse>("/products", {
      params,
    });

    return response.data;
  },
};

export default productService;
