import { ordersDataOption } from "@hooks/useOrdersQuery";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useAppSelector } from "~/config/store";
import type { OrderAttributes } from "~/types/orders.type";

export default function OrdersTable() {
	const [currentPage, setCurrentPage] = useState<number>(1);
	const token = useAppSelector((state) => state.user.jwt);
	const {
		data: { data: products, meta },
	} = useSuspenseQuery(ordersDataOption(token, currentPage));

	const increasePage = () => {
		if (currentPage >= meta.pagination.pageSize) return;
		setCurrentPage(currentPage + 1);
	};

	const decreasePage = () => {
		if (currentPage <= 1) return;
		setCurrentPage(currentPage - 1);
	};

	return (
		<div className="overflow-x-auto bg-base-100 p-4 border border-base-300">
			<table className="table table-md table-zebra">
				<thead>
					<tr>
						<th></th>
						<th>Name</th>
						<th>Address</th>
						<th>Products</th>
						<th>Cost</th>
						<th>Date</th>
					</tr>
				</thead>
				<tbody>
					{products.map((product, i) => {
						return (
							<OrderTableRow
								key={product.id}
								index={i + 1}
								product={product.attributes}
							/>
						);
					})}
				</tbody>
			</table>

			<div className="join w-full flex justify-end mt-6">
				<button
					type="button"
					className="btn join-item"
					onClick={() => decreasePage()}
				>
					<ChevronLeft className="size-5" />
				</button>

				<input
					type="number"
					className="input join-item max-w-16 border-y border-base-300 focus-within:outline-0 focus-within:border-y focus-within:shadow-none flex text-center font-bold"
					onChange={(e) => setCurrentPage(Number(e.target.value))}
					value={currentPage}
				/>

				<button type="button" className="btn join-item pointer-events-none">
					/ {meta.pagination.pageSize}
				</button>

				<button
					type="button"
					className="btn join-item"
					onClick={() => increasePage()}
				>
					<ChevronRight className="size-5" />
				</button>
			</div>
		</div>
	);
}

function OrderTableRow({
	index,
	product,
}: {
	index: number;
	product: OrderAttributes;
}) {
	const date = new Date(product.createdAt).toLocaleDateString("en-US", {
		weekday: "long",
		year: "numeric",
		month: "long",
		day: "numeric",
		hour: "numeric",
	});
	return (
		<tr>
			<th>{index}</th>
			<td>{product.name}</td>
			<td>{product.address}</td>
			<td>{product.cartItems.length}</td>
			<td>{product.orderTotal}</td>
			<td>{date}</td>
		</tr>
	);
}
