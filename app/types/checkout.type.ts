import type { ProductCartType } from "./cart.type";

export type ShippingInfo = {
	name: string;
	address: string;
};

export type CheckoutMeta = {
	token: string;
	cartItems: ProductCartType[];
	chargeTotal: number;
	numItemsInCart: number;
	orderTotal: string;
};

export type CheckoutBodyData = {
	token: string;
	address: string;
	cartItems: ProductCartType[];
	chargeTotal: number;
	name: string;
	numItemsInCart: number;
	orderTotal: string;
};

export type CheckoutResponse = {
	id: number;
	address: string;
	createdAt: string;
	updatedAt: string;
	publishedAt: string;
	name: string;
	orderTotal: string;
	cartItems: ProductCartType[];
	numItemsInCart: number;
};

