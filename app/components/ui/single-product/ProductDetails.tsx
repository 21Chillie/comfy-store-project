import ColorSelector from "@components/ColorSelector";
import InputAmount from "@components/InputAmount";
import { useAppDispatch } from "@config/store";
import { addItem } from "@features/cartSlice";
import formatPrice from "@utils/formatPrice";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { ProductCartType } from "~/types/cart.type";
import type { SingleProduct } from "~/types/product.type";

export default function ProductDetails({ product }: { product: SingleProduct }) {
  const dispatch = useAppDispatch();
  const { attributes, id } = product.data;
  const { image, title, category, price, description, colors, featured, company } = attributes;

  const [currentColor, setCurrentColor] = useState<string>("");
  const [amount, setAmount] = useState<number>(1);

  const productCart: ProductCartType = {
    cartID: `${id}${currentColor}`,
    company,
    image,
    price: Number(price),
    productColor: currentColor,
    productID: id,
    title,
    amount,
  };

  return (
    <>
      <section id="section-product-details" className="mx-auto my-12 w-full max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          <figure>
            <img
              src={image}
              className="aspect-3/4 h-full object-cover"
              alt={`image product of ${title}`}
            />
          </figure>

          <article className="space-y-4">
            <header className="space-y-2">
              <span className="badge badge-primary font-medium">{category}</span>
              <h2 className="text-4xl font-bold tracking-tight">{title}</h2>

              <div>
                <p className="text-xl font-bold">{formatPrice(Number(price))}</p>
              </div>

              <div className="bg-base-100 mt-6 p-3">
                <p className="text-base-content/70 text-left leading-relaxed text-pretty">
                  {description}
                </p>
              </div>
            </header>

            <div>
              <p className="font-medium">Color variant:</p>
              <ColorSelector
                colors={colors}
                currentColor={currentColor}
                setCurrentColor={setCurrentColor}
              />
            </div>

            <div className="mb-6">
              <p className="mb-2 text-base font-medium">Amount:</p>
              <InputAmount amount={amount} setAmount={setAmount} />
            </div>

            <button
              className="btn btn-primary btn-wide flex gap-3"
              type="button"
              onClick={() => dispatch(addItem(productCart))}
            >
              <ShoppingBag className="size-5" />
              Add to bag
            </button>
          </article>
        </div>
      </section>
    </>
  );
}
