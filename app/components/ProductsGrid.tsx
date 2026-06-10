import ProductCard from "@components/ProductCard";
import { Link } from "react-router";
import type { ProductsResponse } from "~/types/product.type";

export default function ProductsGrid({ products }: { products: ProductsResponse }) {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {products.data.map((item) => {
          return (
            <div key={item.id}>
              <Link to={`/products/${item.id}`}>
                <ProductCard product={item} />
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}
