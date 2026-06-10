import { getQueryClient } from "@config/query-client";
import { store, useAppDispatch } from "@config/store";
import { getInitialTheme } from "@features/themeSlice";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { House } from "lucide-react";
import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import {
	isRouteErrorResponse,
	Link,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from "react-router";
import type { Route } from "./+types/root";
import "./app.css";
import { cartStateFromLocal } from "./features/cartSlice";
import { getUserData } from "./features/userSlice";

export const links: Route.LinksFunction = () => [
	{ rel: "preconnect", href: "https://fonts.googleapis.com" },
	{
		rel: "preconnect",
		href: "https://fonts.gstatic.com",
		crossOrigin: "anonymous",
	},
	{
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
	},
];

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				<Links />
			</head>
			<body>
				<Provider store={store}>{children}</Provider>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	const dispatch = useAppDispatch();
	const [queryClient] = useState(() => getQueryClient());

	useEffect(() => {
		dispatch(getInitialTheme());
		dispatch(cartStateFromLocal());
		dispatch(getUserData());
	}, [dispatch]);

	return (
		<>
			<Toaster
				toastOptions={{
					success: {
						style: {
							borderRadius: 0,
						},
						className:
							"!text-base-content !font-medium !bg-base-100 !shadow-md",
						iconTheme: {
							primary: "var(--color-primary)",
							secondary: "var(--color-primary-content)",
						},
					},
					error: {
						style: {
							borderRadius: 0,
						},
						className:
							"!text-base-content !font-medium !bg-base-100 !shadow-md",
						iconTheme: {
							primary: "var(--color-error)",
							secondary: "var(--color-error-content)",
						},
					},
				}}
			/>

			<QueryClientProvider client={queryClient}>
				<ReactQueryDevtools initialIsOpen={false} />
				<Outlet />
			</QueryClientProvider>
		</>
	);
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let status: number = 500;
	let statusText: string = "Oops!";
	let message: string = "An unexpected error occurred.";
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		status = error.status;
		statusText = error.status === 404 ? "Page Not Found" : error.statusText;
		message =
			error.status === 404
				? "The requested page could not be found."
				: error.data || message;
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		message = error.message;
		stack = error.stack;
	}

	return (
		<main className="grid min-h-screen w-screen place-items-center">
			<section
				id="section-root-error"
				className="mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center p-4"
			>
				<header className="mb-6 text-center">
					<div className="relative">
						<span className="text-base-content/25 font-mono text-9xl font-extrabold">
							{status}
						</span>

						<div className="absolute inset-0 grid place-items-center">
							<h1 className="text-base-content font-mono text-5xl font-bold">
								{status}
							</h1>
						</div>
					</div>

					<h2 className="text-4xl leading-relaxed font-bold">{statusText}</h2>
					<p className="text-base-content/70 w-xl">{message}</p>
				</header>

				<Link to={"/"} className="btn btn-primary">
					<span>
						<House className="size-5" />
					</span>

					<p>Back home</p>
				</Link>

				{stack && (
					<div className="mockup-code bg-neutral mt-8 w-full">
						<pre>
							<code className="text-neutral-content/70 font-mono text-sm">
								{stack}
							</code>
						</pre>
					</div>
				)}
			</section>
		</main>
	);
}
