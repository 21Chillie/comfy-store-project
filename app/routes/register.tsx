import RegisterForm from "@components/ui/auth/RegisterForm";
import authService from "@services/auth.service";
import { throwRouteErrorHelper } from "@utils/fetchErrorHelper";
import { isAxiosError } from "axios";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import type { AuthErrorResponse, RegisterFormType } from "~/types/auth.type";
import type { Route } from "./+types/register";

export default function Register({ actionData }: Route.ComponentProps) {
	const user = actionData?.user?.user;
	const error = actionData?.error?.error;
	const navigate = useNavigate();

	useEffect(() => {
		if (error) {
			toast.error(error.message);
		}

		if (user?.email) {
			toast.success("Register success");
			navigate("/login");
		}
	}, [user, error, navigate]);

	return <RegisterForm />;
}

export async function action({ request }: Route.ActionArgs) {
	const formData = await request.formData();
	const payload = Object.fromEntries(formData) as RegisterFormType;

	try {
		const response = await authService.registerUser(payload);

		console.log(response);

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
