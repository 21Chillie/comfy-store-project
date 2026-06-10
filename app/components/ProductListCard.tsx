import { Activity } from "react";
import { Link } from "react-router";
import type { Product } from "~/types/product.type";
import formatPrice from "~/utils/formatPrice";

export default function ProductListCard({ product }: { product: Product }) {
  const { attributes, id } = product;
  const { title, image, featured, price, colors, company, description } = attributes;

  return (
    <Link to={`/products/${id}`}>
      <li className="list-row hover:bg-base-300 group flex transition-colors max-sm:flex-col">
        <figure className="shrink-0">
          <img
            className="rounded-box size-48 object-cover transition-all group-hover:scale-105"
            src={image}
            alt={`image of product ${title}`}
          />
        </figure>

        <div>
          <Activity mode={featured ? "visible" : "hidden"}>
            <div className="badge badge-primary font-medium">NEW</div>
          </Activity>

          <div className="flex justify-between gap-4">
            <h3 className="my-1 text-2xl font-bold tracking-tighter md:text-3xl">{title}</h3>
            <h4 className="text-xl tracking-wide transition-all duration-100 group-hover:font-bold md:text-2xl">
              {formatPrice(Number(price))}
            </h4>
          </div>

          <p className="mb-4 text-xs font-semibold uppercase opacity-60">By {company}</p>

          <p className="line-clamp-2 leading-relaxed tracking-wide text-pretty">{description}</p>
        </div>
      </li>
    </Link>
  );
}
