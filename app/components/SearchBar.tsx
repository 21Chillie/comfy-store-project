import { useAppDispatch, useAppSelector } from "@config/store";
import { setSearch } from "@features/filterSlice";
import { Search, X } from "lucide-react";

export default function SearchBar() {
  const dispatch = useAppDispatch();
  const searchValue = useAppSelector((state) => state.filter.search);

  return (
    <>
      <label className="input focus-within:outline-primary/20 focus-within:border-primary/50 w-full">
        <Search className="text-base-content/50 size-4" />
        <input
          type="search"
          className="grow"
          placeholder="Search products"
          onChange={(e) => dispatch(setSearch(e.target.value))}
          value={searchValue}
        />

        {searchValue && (
          <button
            type="button"
            className="btn btn-circle btn-ghost btn-sm"
            onClick={() => dispatch(setSearch(""))}
          >
            <X className="text-base-content/50 size-4" />
          </button>
        )}
      </label>
    </>
  );
}
