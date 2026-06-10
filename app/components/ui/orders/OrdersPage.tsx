import SectionHeader from "@components/SectionHeader";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ordersDataOption } from "~/hooks/useOrdersQuery";
import OrdersTable from "./OrdersTable";

export default function OrdersPage() {
	const { data: orders } = useSuspenseQuery(ordersDataOption());

	return (
		<section
			id="section-orders"
			className="max-w-7xl mx-auto w-full px-4 md:px-6 my-12"
		>
			<SectionHeader
				heading="Your Orders"
				description={`There is ${orders.meta.pagination.total} total of orders`}
			/>

			<div className="mt-6">
				<OrdersTable />
			</div>
		</section>
	);
}
