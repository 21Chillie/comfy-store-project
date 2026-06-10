import { checkoutService } from "@services/checkout.service";
import { keepPreviousData, queryOptions } from "@tanstack/react-query";

export function ordersDataOption(token?: string, page?: number) {
	return queryOptions({
		queryKey: ["orders", page],
		queryFn: async () => {
			const orders = await checkoutService.getOrders(token, page);
			return orders;
		},
		refetchOnWindowFocus: false,
		staleTime: 1000 * 60 * 10,
		placeholderData: keepPreviousData,
	});
}
