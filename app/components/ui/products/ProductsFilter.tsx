import SearchBar from "@components/SearchBar";
import { useAppDispatch, useAppSelector } from "@config/store";
import { clearFilter, setPrice, setShipping } from "@features/filterSlice";
import { productsPaginatedQueryOption } from "@hooks/useProductsQuery";
import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import formatPrice from "@utils/formatPrice";
import { BtnDropdown, DropdownContent } from "./MenuDropdownFilter";

export default function ProductsFilter() {
  const {
    data: { pages },
  } = useSuspenseInfiniteQuery(productsPaginatedQueryOption());
  const { meta } = pages[0];
  const sortValue = ["a-z", "z-a", "high", "low"];
  const { price: currentPrice, shipping } = useAppSelector((state) => state.filter);
  const dispatch = useAppDispatch();

  return (
    <>
      <div className="flex flex-col gap-4">
        <SearchBar />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {/* Categories */}
          <div className="w-full">
            <BtnDropdown
              type="category"
              targetName="category-filter"
              anchorName="category-filter"
            />

            <DropdownContent
              type="category"
              targetName="category-filter"
              anchorName="category-filter"
              listMenu={meta.categories}
            />
          </div>

          {/* Companies */}
          <div className="w-full">
            <BtnDropdown type="company" targetName="company-filter" anchorName="company-filter" />

            <DropdownContent
              type="company"
              targetName="company-filter"
              anchorName="company-filter"
              listMenu={meta.companies}
            />
          </div>

          {/* Sort */}
          <div className="w-full">
            <BtnDropdown type="order" targetName="order-filter" anchorName="order-filter" />

            <DropdownContent
              type="order"
              targetName="order-filter"
              anchorName="order-filter"
              listMenu={sortValue}
            />
          </div>

          {/* Price Range */}
          <div className="w-full max-w-xs">
            <div className="mb-1">
              <p className="text-sm font-medium">
                Current Price: {formatPrice(Number(currentPrice))}
              </p>
            </div>
            <input
              type="range"
              min={0}
              max="100000"
              value={currentPrice}
              className="range"
              step="1000"
              onChange={(e) => dispatch(setPrice(Number(e.target.value)))}
            />
            <div className="mt-2 flex justify-between px-2.5 text-xs">
              <span>0</span>
              <span>$1,000</span>
            </div>
          </div>

          {/* Free Shipping */}
          <div className="flex w-full items-center gap-3">
            <p>Free Shipping: </p>
            <input
              type="checkbox"
              checked={shipping}
              onChange={() => dispatch(setShipping())}
              className="checkbox"
            />
          </div>

          {/* Clear Filter */}
          <div className="flex w-full items-center">
            <button
              type="button"
              className="btn btn-block btn-soft"
              onClick={() => dispatch(clearFilter())}
            >
              Reset Filter
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
