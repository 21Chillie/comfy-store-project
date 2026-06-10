import { useAppDispatch, useAppSelector } from "@config/store";
import { clearCart } from "@features/cartSlice";
import { logoutUser } from "@features/userSlice";
import { Link, useNavigate } from "react-router";
import { getQueryClient } from "~/config/query-client";

export default function Header() {
	const queryClient = getQueryClient();
	const user = useAppSelector((state) => state.user.user?.username);
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const handeLogout = () => {
		dispatch(logoutUser());
		dispatch(clearCart());
		queryClient.invalidateQueries();
		navigate("/");
	};

	return (
		<aside className="bg-neutral px-4 md:px-6 py-1.5">
			<div className="max-w-7xl mx-auto">
				<div className="flex gap-6 items-center justify-center md:justify-end">
					{user ? (
						<>
							<p>Hello, {user}</p>
							<button
								type="button"
								className="btn btn-outline btn-sm btn-primary my-1"
								onClick={() => handeLogout()}
							>
								Logout
							</button>
						</>
					) : (
						<>
							<LinkAuth text="Sign in / Guest" path="/login" />
							<LinkAuth text="Create account" path="/register" />
						</>
					)}
				</div>
			</div>
		</aside>
	);
}

function LinkAuth({ text, path }: { text: string; path: string }) {
	return (
		<>
			<div className="group">
				<Link to={path} className="text-neutral-content text-sm">
					{text}
				</Link>
				<div className="w-0 h-px rounded-full bg-primary group-hover:w-full transition-all"></div>
			</div>
		</>
	);
}
