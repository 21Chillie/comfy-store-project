import { useAppDispatch, useAppSelector } from "@config/store";
import { setCategory, setCompany, setOrder } from "@features/filterSlice";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";

export function BtnDropdown({
  type,
  targetName,
  anchorName,
}: {
  type: "category" | "company" | "order";
  targetName: string;
  anchorName: string;
}) {
  let state: string;
  const {
    category: categoryState,
    company: companyState,
    order: orderState,
  } = useAppSelector((state) => state.filter);

  if (type === "category") {
    state = categoryState && categoryState !== "all" ? categoryState : type;
  } else if (type === "company") {
    state = companyState && companyState !== "all" ? companyState : type;
  } else {
    state = orderState;
  }

  return (
    <>
      <button
        className="btn btn-block btn-outline bg-base-100 border-base-content/20 flex items-center justify-between capitalize"
        popoverTarget={targetName}
        style={{ anchorName: `--${anchorName}` } /* as React.CSSProperties */}
      >
        <span>{state}</span>
        <span>
          <ChevronDown className="size-4" />
        </span>
      </button>
    </>
  );
}

// The target name and anchor name must be same as the button
export function DropdownContent({
  type,
  targetName,
  anchorName,
  listMenu,
}: {
  type: "category" | "company" | "order";
  targetName: string;
  anchorName: string;
  listMenu: string[];
}) {
  const dispatch = useAppDispatch();

  // Select item in unordered list for closing menu dropdown when selecting
  const popoverRef = useRef<HTMLUListElement>(null);

  const {
    category: categoryState,
    company: companyState,
    order: orderState,
  } = useAppSelector((state) => state.filter);

  const handleChange = (value: string) => {
    if (type === "category") {
      const categoryValue = value as typeof categoryState;
      dispatch(setCategory(categoryValue || "all"));
    } else if (type === "company") {
      const companyValue = value as typeof companyState;
      dispatch(setCompany(companyValue || "all"));
    } else {
      const orderValue = value as typeof orderState;
      dispatch(setOrder(orderValue || "a-z"));
    }
  };

  return (
    <>
      <ul
        ref={popoverRef}
        className="dropdown menu rounded-box bg-base-100 border-base-300 mt-2 w-52 border shadow-md"
        popover="auto" // attach this, this is native html popover property
        id={targetName}
        style={{ anchorName: `--${anchorName}` } /* as React.CSSProperties */}
      >
        {listMenu.map((item) => {
          const currentCategory = (item as typeof categoryState) === categoryState;
          const currentCompany = (item as typeof companyState) === companyState;
          const currentOrder = (item as typeof orderState) === orderState;

          return (
            <li key={item}>
              <button
                type="button"
                className={`btn flex justify-start capitalize ${type === "category" && currentCategory ? "btn-active" : "btn-ghost"} ${type === "company" && currentCompany ? "btn-active" : "btn-ghost"} ${type === "order" && currentOrder ? "btn-active" : "btn-ghost"}`}
                onClick={() => {
                  handleChange(item);
                  // Close menu dropdown
                  popoverRef.current?.hidePopover();
                }}
              >
                {item}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
