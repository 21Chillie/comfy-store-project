import ProductsGrid from "@components/ProductsGrid";
import ProductsList from "@components/ProductsList";
import SectionHeader from "@components/SectionHeader";
import ToggleViewProduct from "@components/ui/products/ToggleViewProduct";
import { useAppSelector } from "@config/store";
import { productsPaginatedQueryOption } from "@hooks/useProductsQuery";
import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { Activity, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { useDebounce } from "use-debounce";
import ProductsFilter from "./ProductsFilter";

export default function ProductsPage() {
  const viewState = useAppSelector((state) => state.products.productView);

  const filters = useAppSelector((state) => state.filter);
  const [debouncedSearch] = useDebounce(filters.search, 500);
  const [debouncedPrice] = useDebounce(filters.price, 500);

  const filterParams = {
    ...filters,
    search: debouncedSearch,
    price: debouncedPrice,
  };

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useSuspenseInfiniteQuery(
    productsPaginatedQueryOption(filterParams),
  );

  // * THIS IS CODE BELOW IS FOR INFINITE SCROLL *
  // Sentinel observer: when this element enters viewport (which is in this case is 200px), trigger next-page fetch.
  const { ref: sentinelRef, inView } = useInView({
    rootMargin: "200px",
  });

  // Infinite query returns pages[]; flatten all pages so UI renders one combined list.
  const productsData = data.pages.flatMap((page) => page.data);
  const products = {
    data: productsData,
    meta: data.pages[0]?.meta,
  };

  useEffect(() => {
    // Load more only when sentinel is visible, there is another page, and no active fetch.
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, inView, isFetchingNextPage]);

  return (
    <>
      <section id="section-products" className="flex flex-col gap-12 lg:flex-row">
        <div className="shrink-0">
          <ProductsFilter />
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between gap-6">
            <SectionHeader
              description={`${productsData.length} of ${products.meta.pagination.total} items found`}
            />

            <div className="shrink-0">
              <ToggleViewProduct />
            </div>
          </div>

          <div>
            <Activity mode={viewState === "grid" ? "visible" : "hidden"}>
              <ProductsGrid products={products} />
            </Activity>

            <Activity mode={viewState === "list" ? "visible" : "hidden"}>
              <ProductsList products={products} />
            </Activity>

            {/* Invisible trigger point for infinite scroll */}
            <div ref={sentinelRef} className="h-1" />

            <Activity mode={isFetchingNextPage ? "visible" : "hidden"}>
              <div className="mt-4 text-center text-sm opacity-70">Loading more products...</div>
            </Activity>

            <Activity mode={!hasNextPage ? "visible" : "hidden"}>
              <div className="mt-4 text-center text-sm opacity-70">You have reached the end.</div>
            </Activity>
          </div>
        </div>
      </section>
    </>
  );
}
