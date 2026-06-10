import formatPrice from "@utils/formatPrice";
import { Activity } from "react";
import type { Product } from "~/types/product.type";

export default function ProductCard({ product }: { product: Product }) {
  const { attributes } = product;
  const { title, image, featured, price, colors, company } = attributes;
  return (
    <article className="card bg-base-100 relative transition-all hover:scale-105">
      <figure>
        <img className="aspect-square object-cover" src={image} alt={`product image of ${title}`} />
      </figure>

      <Activity mode={featured ? "visible" : "hidden"}>
        <div className="badge badge-primary text-primary-content absolute top-2 right-2 font-bold">
          NEW
        </div>
      </Activity>

      <div className="badge badge-accent text-accent-content absolute top-2 left-2 font-bold">
        {company}
      </div>

      <div className="card-body">
        <div className="flex items-center justify-between gap-2">
          <h4 className="card-title line-clamp-1">{title}</h4>
        </div>

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <p className="text-sm font-bold tracking-wide">{formatPrice(Number(price))}</p>

          <div className="flex">
            {colors.map((col) => {
              return (
                <div
                  key={col}
                  className={`size-4 rounded-full`}
                  style={{ backgroundColor: col }}
                ></div>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
