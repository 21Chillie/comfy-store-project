import ProductDetails from "@components/ui/single-product/ProductDetails";
import { getQueryClient } from "@config/query-client";
import { productIdQueryOption } from "@hooks/useProductsQuery";
import { dehydrate, HydrationBoundary, useSuspenseQuery } from "@tanstack/react-query";
import { throwRouteErrorHelper } from "@utils/fetchErrorHelper";
import type { Route } from "./+types/single-product";

export async function loader({ params }: Route.LoaderArgs) {
  const id = params.id;
  const queryClient = getQueryClient();

  try {
    await queryClient.prefetchQuery(productIdQueryOption(id));
    return { dehydratedState: dehydrate(queryClient), id };
  } catch (err: unknown) {
    return throwRouteErrorHelper(err);
  }
}

let isInitialRequest = true;

export async function clientLoader({ serverLoader, params }: Route.ClientLoaderArgs) {
  if (isInitialRequest) {
    isInitialRequest = false;
    return serverLoader();
  }

  return { dehydratedState: undefined, id: params.id };
}

clientLoader.hydrate = true as const;

export default function SingleProduct({ loaderData }: Route.ComponentProps) {
  const { data: product } = useSuspenseQuery(productIdQueryOption(loaderData.id));

  return (
    <>
      <HydrationBoundary state={loaderData.dehydratedState}>
        <ProductDetails product={product} />
      </HydrationBoundary>
    </>
  );
}
