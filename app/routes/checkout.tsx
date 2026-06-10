import CheckoutPage from "@components/ui/checkout/CheckoutPage";
import { store } from "@config/store";
import { throwRouteErrorHelper } from "@utils/fetchErrorHelper";
import { isAxiosError } from "axios";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { redirect, useNavigate } from "react-router";
import { checkoutService } from "~/services/checkout.service";
import type { AuthErrorResponse } from "~/types/auth.type";
import type { CheckoutBodyData } from "~/types/checkout.type";
import type { Route } from "./+types/checkout";

export async function clientLoader() {
	const user = store.getState().user.user?.email;

	if (!user) {
		throw redirect("/login");
	}

	return null;
}

export function HydrateFallback() {
	return (
		<div className="w-screen min-h-screen flex justify-center items-center">
			<span className="skeleton skeleton-text">Loading the page...</span>
		</div>
	);
}

export default function Checkout({ actionData }: Route.ComponentProps) {
	const navigate = useNavigate();

	useEffect(() => {
		if (actionData?.checkout) {
			navigate("/");
			toast.success("Checkout successful!");
		} else if (actionData?.error?.error.message) {
			if (
				actionData.error.error.status === 401 ||
				actionData.error.error.status === 403
			) {
				toast.error(actionData.error.error.message);
				throw navigate("/login");
			}

			toast.error(actionData.error.error.message);
		}
	}, [actionData, navigate]);

	return <CheckoutPage />;
}

export async function action({ request }: Route.ActionArgs) {
	const formData = await request.formData();
	const payload = Object.fromEntries(
		formData.entries(),
	) as unknown as CheckoutBodyData;

	const cartItemsRaw = payload.cartItems as unknown as string;
	const cartItemsParsed = JSON.parse(cartItemsRaw);

	try {
		const checkoutResponse = await checkoutService.createOrder({
			...payload,
			cartItems: cartItemsParsed,
		});

		return { checkout: checkoutResponse, error: null };
	} catch (err: unknown) {
		if (isAxiosError(err)) {
			const errorData = err.response?.data as AuthErrorResponse;

			console.log(errorData);
			return { checkout: null, error: errorData };
		}

		throwRouteErrorHelper(err);
	}
}
