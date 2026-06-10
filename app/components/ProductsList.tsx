import ProductListCard from "@components/ProductListCard";
import type { ProductsResponse } from "~/types/product.type";

export default function ProductsList({ products }: { products: ProductsResponse }) {
  return (
    <>
      <ul className="list bg-base-100 rounded-box shadow-md">
        {products.data.map((product) => {
          return <ProductListCard key={product.id} product={product} />;
        })}
      </ul>
    </>
  );
}
