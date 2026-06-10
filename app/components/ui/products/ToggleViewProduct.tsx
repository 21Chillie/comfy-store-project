import { useAppDispatch, useAppSelector } from "@config/store";
import { setProductView } from "@features/productsSlice";
import { LayoutGrid, LayoutList } from "lucide-react";

export default function ToggleViewProduct() {
  const viewType = ["grid", "list"];

  return (
    <>
      <div className="flex gap-2 flex-wrap">
        {viewType.map((view) => {
          const viewName = view as "grid" | "list";

          return <ButtonViewProduct key={view} viewName={viewName} />;
        })}
      </div>
    </>
  );
}

function ButtonViewProduct({ viewName }: { viewName: "grid" | "list" }) {
  const viewState = useAppSelector((state) => state.products.productView);
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      className={`btn btn-circle ${viewState === viewName && "btn-accent btn-active"}`}
      onClick={() => dispatch(setProductView(viewName))}
    >
      {viewName === "grid" ? <LayoutGrid className="size-6" /> : <LayoutList className="size-6" />}
    </button>
  );
}
