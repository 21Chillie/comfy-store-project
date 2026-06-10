import LoginForm from "@components/ui/auth/LoginForm";
import { useAppDispatch } from "@config/store";
import { loginUser } from "@features/userSlice";
import authService from "@services/auth.service";
import { throwRouteErrorHelper } from "@utils/fetchErrorHelper";
import { isAxiosError } from "axios";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import type { AuthErrorResponse, LoginFormType } from "~/types/auth.type";
import type { Route } from "./+types/login";

export default function Login({ actionData }: Route.ComponentProps) {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const user = actionData?.user;
	const error = actionData?.error?.error;

	useEffect(() => {
		if (user) {
			dispatch(loginUser(user));
			navigate("/");
		} else if (error) {
			toast.error(error.message);
		}
	}, [user, error, dispatch, navigate]);

	return (
		<>
			<LoginForm />
		</>
	);
}

export async function action({ request }: Route.ActionArgs) {
	const formData = await request.formData();
	const payload = Object.fromEntries(formData) as LoginFormType;

	try {
		const response = await authService.loginUser(payload);

		return { user: response, error: null };
	} catch (err: unknown) {
		if (isAxiosError(err)) {
			const errorData = err.response?.data as AuthErrorResponse;

			console.log(errorData);
			return { user: null, error: errorData };
		}

		throwRouteErrorHelper(err);
	}
}
