## TanStack Query Infinite Scroll Docs (`useSuspenseInfiniteQuery`)

### 1. Core idea

You need 3 things:

1. API fetch that accepts page number.
2. `useSuspenseInfiniteQuery` with correct `getNextPageParam`.
3. A trigger to call `fetchNextPage()`:

- with `useInView` package, or
- with native `IntersectionObserver`.

---

### 2. Query setup (required for both approaches)

```ts
// hooks/product/getProductsQuery.ts
import { infiniteQueryOptions } from "@tanstack/react-query";
import productService from "@services/products.service";
import type { FilterParamsType } from "~/types/productFilter.type";

export function productsPaginatedQueryOption(params?: FilterParamsType) {
  return infiniteQueryOptions({
    queryKey: ["products", params],
    queryFn: async ({ pageParam }) => {
      const nextParams = params
        ? { ...params, page: Number(pageParam) }
        : { page: Number(pageParam) };

      return productService.getProductWithFilter(nextParams);
    },
    initialPageParam: params?.page || 1,
    getNextPageParam: (lastPage) => {
      const { page, pageCount } = lastPage.meta.pagination;
      return page < pageCount ? page + 1 : undefined;
    },
  });
}
```

Important:

- `queryFn` must use `pageParam`.
- `getNextPageParam` must use `<`, not `<=`.

---

### 3. Data shaping in UI

```ts
const { data } = useSuspenseInfiniteQuery(productsPaginatedQueryOption(filters));

const items = data.pages.flatMap((page) => page.data);
const meta = data.pages[0]?.meta;
```

Render from `items`, not `data.pages[0].data`.

---

## Approach A: With `react-intersection-observer` (`useInView`)

### Install

```bash
bun add react-intersection-observer
# or npm i react-intersection-observer
```

### Usage

```tsx
import ProductsGrid from "@components/ProductsGrid";
import ProductsList from "@components/ProductsList";
import SectionHeader from "@components/SectionHeader";
import ToggleViewProduct from "@components/ui/products/ToggleViewProduct";
import { useAppSelector } from "@config/store";
import { productsPaginatedQueryOption } from "@hooks/product/getProductsQuery";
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

  const { ref: sentinelRef, inView } = useInView({
    rootMargin: "200px",
  });

  const productsData = data.pages.flatMap((page) => page.data);
  const metaData = data.pages[0]?.meta;

  const products = {
    data: productsData,
    meta: metaData,
  };

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <section id="section-products" className="flex flex-col gap-12 lg:flex-row">
      <div className="shrink-0">
        <ProductsFilter />
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between gap-6">
          <SectionHeader
            description={`${productsData.length} of ${metaData.pagination.total} items found`}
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
  );
}
```

Why `rootMargin: "200px"`:

- preloads before user reaches bottom.

---

## Approach B: Without package (native `IntersectionObserver`)

```tsx
import { useEffect, useRef } from "react";
import { useSuspenseInfiniteQuery } from "@tanstack/react-query";

const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useSuspenseInfiniteQuery(
  productsPaginatedQueryOption(filters),
);

const sentinelRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  if (!sentinelRef.current || !hasNextPage) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    { rootMargin: "200px" },
  );

  observer.observe(sentinelRef.current);
  return () => observer.disconnect();
}, [fetchNextPage, hasNextPage, isFetchingNextPage]);

return (
  <>
    {/* ...items */}
    <div ref={sentinelRef} className="h-1" />
  </>
);
```

---

### 4. Loading and end states (recommended)

```tsx
{
  isFetchingNextPage && <p>Loading more...</p>;
}
{
  !hasNextPage && <p>You have reached the end.</p>;
}
```

---

### 5. Common mistakes

1. Only rendering first page:

- Wrong: `data.pages[0].data`
- Correct: `data.pages.flatMap(page => page.data)`

2. Ignoring `pageParam` in `queryFn`.

3. Wrong next-page logic:

- Wrong: `page <= pageCount`
- Correct: `page < pageCount`

4. Trigger loop risk:

- Always guard with `!isFetchingNextPage`.

5. API pagination key mismatch:

- Some backends need `pagination[page]` and `pagination[pageSize]` instead of `page`.

---

### 6. Debug checklist

1. Confirm network requests include page 1, page 2, etc.
2. Confirm `hasNextPage` is `true` after first page.
3. Confirm sentinel is actually rendered below items.
4. Log query state quickly:

```ts
console.log({ inView, hasNextPage, isFetchingNextPage, pages: data.pages.length });
```

---

### 7. Which approach should you use?

- Use `useInView` if you want cleaner, shorter React code.
- Use native observer if you want zero extra dependency.

Both are valid; behavior is the same when implemented correctly.
