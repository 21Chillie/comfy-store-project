import { useAppSelector } from "@config/store";
import { useFormCheckout } from "@hooks/useFormCheckout";
import type { CheckoutMeta } from "~/types/checkout.type";
import formatPrice from "~/utils/formatPrice";

export default function CheckoutForm() {
	const form = useFormCheckout();
	const metaData: CheckoutMeta = {
		token: useAppSelector((state) => state.user.jwt) || "",
		cartItems: useAppSelector((state) => state.cart.cartItems),
		chargeTotal: useAppSelector((state) => state.cart.orderTotal),
		numItemsInCart: useAppSelector((state) => state.cart.numItemsInCart),
		orderTotal: formatPrice(useAppSelector((state) => state.cart.orderTotal)),
	};

	const handleCheckoutSubmit = (e: React.SubmitEvent) => {
		e.preventDefault();
		e.stopPropagation();
		form.handleSubmit({ ...metaData });
	};

	return (
		<div className="card bg-base-100 border border-base-300 p-4">
			<header>
				<h3 className="text-xl md:text-2xl font-medium tracking-tight mb-6">
					Shipping Information
				</h3>
			</header>

			<form className="space-y-1" onSubmit={handleCheckoutSubmit}>
				<form.AppField name="name">
					{(field) => (
						<field.TextFieldInput
							type="text"
							legend="Name"
							required={true}
							placeholder="John Doe"
						/>
					)}
				</form.AppField>

				<form.AppField name="address">
					{(field) => (
						<field.TextFieldInput
							type="text"
							legend="Address"
							required={true}
							placeholder="Ganton, Los Santos, San Andreas"
						/>
					)}
				</form.AppField>

				<div className="mt-6">
					<form.ButtonSubmit actionName="Place you order" />
				</div>
			</form>
		</div>
	);
}
