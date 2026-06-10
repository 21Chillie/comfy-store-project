import { useAppDispatch, useAppSelector } from "@config/store";
import { clearCart, editItem, removeItem } from "@features/cartSlice";
import formatPrice from "@utils/formatPrice";
import { BrushCleaning, Minus, Plus, Trash } from "lucide-react";
import type { ProductCartType } from "~/types/cart.type";

export default function CartList() {
  const cartItems = useAppSelector((state) => state.cart.cartItems);
  const dispatch = useAppDispatch();

  return (
    <>
      <div className="space-y-3">
        <ul className="list bg-base-100 rounded-box border-base-300 border">
          {cartItems.length > 0 ? (
            cartItems.map((item) => {
              return (
                <li key={item.cartID} className="list-row">
                  <CartItemlist product={item} />
                </li>
              );
            })
          ) : (
            <div className="p-4">
              <p>There are no items in your cart.</p>
            </div>
          )}
        </ul>

        {cartItems.length > 0 && (
          <button
            className="btn btn-ghost btn-error space-x-1"
            onClick={() => dispatch(clearCart())}
          >
            <BrushCleaning className="size-5" />

            <p>Clear entire cart</p>
          </button>
        )}
      </div>
    </>
  );
}

function CartItemlist({ product }: { product: ProductCartType }) {
  const { cartID, company, image, price, productColor, productID, title, amount } = product;

  const dispatch = useAppDispatch();
  const handleReduceAmount = () => {
    if (amount <= 1) {
      return dispatch(removeItem({ cartID }));
    }

    dispatch(editItem({ cartID, amount: amount - 1 }));
  };

  return (
    <>
      <div>
        <img className="rounded-box size-32 object-cover" src={image} />
      </div>
      <div>
        <div className="flex justify-between gap-4">
          <h5 className="text-lg font-medium md:text-xl">{title}</h5>

          <button
            type="button"
            className="btn btn-ghost btn-circle"
            onClick={() => dispatch(removeItem({ cartID }))}
          >
            <Trash className="size-5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <p className="text-sm md:text-base">Color variant:</p>
          <div
            className="bg size-3 rounded-full md:size-4"
            style={{ backgroundColor: productColor }}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="join mt-6">
            <button
              className="btn join-item"
              type="button"
              onClick={() => dispatch(editItem({ cartID, amount: amount + 1 }))}
            >
              <Plus className="size-4" />
            </button>

            <input
              type="text"
              className="border-base-300 max-w-12 border-y text-center"
              readOnly={true}
              value={amount}
            />

            <button className="btn join-item" type="button" onClick={() => handleReduceAmount()}>
              <Minus className="size-4" />
            </button>
          </div>

          <h5 className="text-lg font-bold md:text-xl">{formatPrice(price * amount)}</h5>
        </div>
      </div>
    </>
  );
}
