import api from "@config/axios";
import type { CheckoutBodyData, CheckoutResponse } from "~/types/checkout.type";
import type { OrdersResponse } from "~/types/orders.type";

export const checkoutService = {
	createOrder: async (formData: CheckoutBodyData) => {
		const { token, ...bodyData } = formData;

		const response = await api.post<CheckoutResponse>(
			"/orders",
			{ data: bodyData },
			{
				headers: { Authorization: `Bearer ${token}` },
			},
		);

		return response.data;
	},

	getOrders: async (token?: string, page?: number) => {
		console.log(page);
		const response = await api.get<OrdersResponse>("/orders", {
			params: {
				page,
			},
			headers: { Authorization: `Bearer ${token}` },
		});

		return response.data;
	},
};
