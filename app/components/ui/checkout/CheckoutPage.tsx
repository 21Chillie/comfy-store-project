import SectionHeader from "@components/SectionHeader";
import { useAppSelector } from "@config/store";
import { Activity } from "react";
import CheckoutForm from "./CheckoutForm";
import CheckoutSummary from "./CheckoutSummary";

export default function CheckoutPage() {
	const cartTotal = useAppSelector((state) => state.cart.cartTotal);

	return (
		<section
			id="section-checkout"
			className="max-w-7xl px-4 md:px-6 my-12 space-y-6"
		>
			<SectionHeader heading="Place Your Order" />

			<div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt">
				<div className="col-span-1  md:col-span-8">
					{cartTotal > 0 ? (
						<CheckoutForm />
					) : (
						<div className="p-4 bg-base-100 border-base-300">
							<p>You don't checkout any items yet.</p>
						</div>
					)}
				</div>

				<Activity mode={cartTotal > 0 ? "visible" : "hidden"}>
					<div className="col-span-1 md:col-span-4">
						<div className="card bg-base-100 border border-base-300 p-4">
							<CheckoutSummary />
						</div>
					</div>
				</Activity>
			</div>
		</section>
	);
}
