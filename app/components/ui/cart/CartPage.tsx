import { useAppSelector } from "@config/store";
import CartList from "./CartList";
import OrderSummary from "./OrderSummary";
import { Activity } from "react";

export default function CartPage() {
  const cartItems = useAppSelector((state) => state.cart.cartItems);

  return (
    <>
      <div>
        <header className="mb-6">
          <h3 className="text-2xl font-bold tracking-tight md:text-3xl">Shopping Cart</h3>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <section id="section-cart-items" className="card col-span-1 md:col-span-8">
            <CartList />
          </section>

          <Activity mode={cartItems.length > 0 ? "visible" : "hidden"}>
            <section
              id="section-order-summary"
              className="border-base-300 col-span-1 border md:col-span-4"
            >
              <div className="card bg-base-100 p-4">
                <OrderSummary />
              </div>
            </section>
          </Activity>
        </div>
      </div>
    </>
  );
}
