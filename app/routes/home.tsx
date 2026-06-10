import FeaturedProducts from "@components/ui/home/FeaturedProducts";
import Hero from "@components/ui/home/Hero";
import { getQueryClient } from "@config/query-client";
import { productsQueryOption } from "@hooks/useProductsQuery";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { throwRouteErrorHelper } from "@utils/fetchErrorHelper";
import type { Route } from "./+types/home";
import { ErrorPage } from "./error";

export function meta() {
	return [
		{ title: "New React Router App" },
		{ name: "description", content: "Welcome to React Router!" },
	];
}

export async function loader() {
	const queryClient = getQueryClient();

	try {
		await queryClient.prefetchQuery(productsQueryOption());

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

export default function Home({ loaderData }: Route.ComponentProps) {
	return (
		<>
			<HydrationBoundary state={loaderData.dehydratedState}>
				<div className="flex flex-col gap-12">
					<Hero />

					<div className="mx-auto w-full max-w-7xl px-4 md:px-6">
						<FeaturedProducts />
					</div>
				</div>
			</HydrationBoundary>
		</>
	);
}

export { ErrorPage as ErrorBoundary };
