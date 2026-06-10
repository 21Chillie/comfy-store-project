import OrdersPage from "@components/ui/orders/OrdersPage";
import { getQueryClient } from "@config/query-client";
import { ordersDataOption } from "@hooks/useOrdersQuery";
import { dehydrate, HydrationBoundary, useQuery } from "@tanstack/react-query";
import { throwRouteErrorHelper } from "@utils/fetchErrorHelper";
import { isAxiosError } from "axios";
import toast from "react-hot-toast";
import { redirect } from "react-router";
import type { AuthErrorResponse, AuthResponse } from "~/types/auth.type";
import type { Route } from "./+types/orders";

export async function clientLoader() {
	const queryClient = getQueryClient();
	const userRaw = localStorage.getItem("user");

	if (!userRaw) throw redirect("/login");

	const { jwt: token } = JSON.parse(userRaw) as AuthResponse;

	console.log(token);

	try {
		await queryClient.prefetchQuery(ordersDataOption(token));

		return { dehydratedState: dehydrate(queryClient) };
	} catch (err: unknown) {
		if (isAxiosError(err)) {
			const errorData = err.response?.data as AuthErrorResponse;

			if (errorData.error.status === 401 || errorData.error.status === 403) {
				toast.error(errorData.error.message);
				return { dehydratedState: undefined };
			}

			toast.error(errorData.error.message);
			return { dehydratedState: undefined };
		}

		throwRouteErrorHelper(err);
	}
}

export function HydrateFallback() {
	return (
		<div className="w-screen min-h-screen flex justify-center items-center">
			<span className="skeleton skeleton-text">Loading the page...</span>
		</div>
	);
}

export default function Orders({ loaderData }: Route.ComponentProps) {
	const { data: orders } = useQuery(ordersDataOption());
	console.log(orders);

	return (
		<HydrationBoundary state={loaderData.dehydratedState}>
			<OrdersPage />
		</HydrationBoundary>
	);
}
