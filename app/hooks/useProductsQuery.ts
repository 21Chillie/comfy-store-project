import productService from "@services/products.service";
import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import type { FilterParamsType } from "~/types/productFilter.type";

export function productsQueryOption() {
  return queryOptions({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await productService.getAll();
      return response;
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function productIdQueryOption(id: string) {
  return queryOptions({
    queryKey: ["products", id],
    queryFn: async () => {
      const response = await productService.getProductById(id);
      return response;
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function productsPaginatedQueryOption(params?: FilterParamsType) {
  return infiniteQueryOptions({
    queryKey: ["products", params],
    queryFn: async ({ pageParam }) => {
      const nextParams = params ? { ...params, page: Number(pageParam) } : undefined;
      const response = await productService.getProductWithFilter(nextParams);
      return response;
    },
    initialPageParam: params?.page || 1,
    getNextPageParam: (lastPage) => {
      const { page, pageCount } = lastPage.meta.pagination;

      return page < pageCount ? page + 1 : undefined;
    },

    staleTime: 1000 * 60 * 5,
  });
}
