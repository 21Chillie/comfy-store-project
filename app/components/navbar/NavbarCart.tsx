import { ShoppingCart } from "lucide-react";
import { Link } from "react-router";
import { useAppSelector } from "~/config/store";

export default function NavbarCart() {
  const cartItemsAmount = useAppSelector((state) => state.cart.cartItems.length);

  return (
    <>
      <Link to={"/cart"} role="button" className="btn btn-ghost btn-square">
        <div className="indicator">
          {/* Icon */}
          <ShoppingCart className="size-6" />

          {cartItemsAmount > 0 && (
            <span className="indicator-item flex h-4 w-4">
              {/* Ping Animation Layer */}
              <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"></span>

              {/* Badge */}
              <span className="bg-primary text-primary-content relative inline-flex h-4 w-4 items-center justify-center rounded-full border-none text-[10px] font-bold">
                {cartItemsAmount}
              </span>
            </span>
          )}
        </div>
      </Link>
    </>
  );
}
