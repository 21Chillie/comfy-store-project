import type {
	LoginFormSchema,
	RegisterFormSchema,
} from "@schemas/auth-form.schema";
import type { AnyFieldMeta } from "@tanstack/react-form";
import type z from "zod";

// Form Data
export type LoginFormType = z.infer<typeof LoginFormSchema>;
export type RegisterFormType = z.infer<typeof RegisterFormSchema>;

export type FieldErrorPropsType = {
	meta: AnyFieldMeta;
	label?: string;
};

// register response success
export type User = {
	id: number;
	username: string;
	email: string;
	provider: string;
	confirmed: boolean;
	blocked: boolean;
	createdAt: string; // ISO 8601 datetime string
	updatedAt: string; // ISO 8601 datetime string
};

export type AuthResponse = {
	jwt: string;
	user: User;
};

// register error response
export type AuthErrorResponse = {
	data: null;
	error: ApiError;
};

export type ApiError = {
	status: number;
	name: string;
	message: string;
	details: ErrorDetails;
};

export type ErrorDetails = {
	errors: ValidationError[];
};

export type ValidationError = {
	path: string[];
	message: string;
	name: string;
};
