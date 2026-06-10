import type { ProductCartType } from "./cart.type";
import type { Meta } from "./product.type";

export interface OrderAttributes {
	name: string;
	address: string;
	orderTotal: string;
	cartItems: ProductCartType[];
	numItemsInCart: number;
	createdAt: string;
	updatedAt: string;
	publishedAt: string;
}

export interface OrderData {
	id: number;
	attributes: OrderAttributes;
}

export interface OrdersResponse {
	data: OrderData[];
	meta: Pick<Meta, "pagination">;
}
