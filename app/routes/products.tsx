import { getQueryClient } from "@config/query-client";
import { productsPaginatedQueryOption } from "@hooks/useProductsQuery";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { throwRouteErrorHelper } from "@utils/fetchErrorHelper";
import ProductsPage from "~/components/ui/products/ProductsPage";
import type { Route } from "./+types/products";

export async function loader() {
	const queryClient = getQueryClient();

	try {
		await queryClient.prefetchInfiniteQuery(productsPaginatedQueryOption());

		return { dehydratedState: dehydrate(queryClient) };
	} catch (err: unknown) {
		throwRouteErrorHelper(err);
	}
}

let isInitialRequest = true;

export async function clientLoader({ serverLoader }: Route.ClientLoaderArgs) {
	if (isInitialRequest) {
		isInitialRequest = false;
		return serverLoader();
	}

	return { dehydratedState: undefined };
}

clientLoader.hydrate = true as const;

export default function Products({ loaderData }: Route.ComponentProps) {
	return (
		<>
			<HydrationBoundary state={loaderData.dehydratedState}>
				<div className="mx-auto my-12 w-full max-w-7xl px-4 md:px-6">
					<ProductsPage />
				</div>
			</HydrationBoundary>
		</>
	);
}
