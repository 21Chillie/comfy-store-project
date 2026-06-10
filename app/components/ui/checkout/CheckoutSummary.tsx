import { useAppSelector } from "@config/store";
import formatPrice from "@utils/formatPrice";

export default function CheckoutSummary() {
	const { cartTotal, tax, shipping, orderTotal } = useAppSelector(
		(state) => state.cart,
	);

	const orderSummaryValue = [
		{ title: "Subtotal", value: formatPrice(cartTotal) },
		{ title: "Tax", value: formatPrice(tax) },
		{ title: "Shipping", value: formatPrice(shipping) },
	];

	return (
		<>
			<div className="mb-6 space-y-6">
				<div className="border-base-300 space-y-1 border-b pb-6">
					{orderSummaryValue.map((item) => {
						const { title, value } = item;

						return (
							<div className="flex items-center justify-between" key={title}>
								<p className="text-base-content text-base">{title}</p>
								<p className="text-base-content text-base font-medium">
									{value}
								</p>
							</div>
						);
					})}
				</div>

				<div className="flex items-center justify-between">
					<h5 className="text-lg md:text-xl">Total</h5>
					<h5 className="text-primary text-lg font-bold md:text-xl">
						{formatPrice(orderTotal)}
					</h5>
				</div>
			</div>
		</>
	);
}
