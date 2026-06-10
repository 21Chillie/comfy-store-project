import { productsQueryOption } from "@hooks/useProductsQuery";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import ProductsGrid from "~/components/ProductsGrid";

export default function FeaturedProducts() {
  const { data: products } = useSuspenseQuery(productsQueryOption());

  return (
    <>
      <section id="section-featured-products">
        <header className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="mb-2 text-4xl font-bold tracking-tight">New Arrivals</h2>

            <p className="text-base-content/80 hidden text-base leading-relaxed md:block">
              Explore amazing offer to find out what's happening now
            </p>
          </div>

          <Link
            to={"/products"}
            className="hover:text-primary flex shrink-0 gap-1 transition-colors"
          >
            <span>View All</span> <ArrowRight className="size-6" />
          </Link>
        </header>

        <ProductsGrid products={products} />
      </section>
    </>
  );
}
