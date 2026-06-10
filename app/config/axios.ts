import axios, { type AxiosResponse, isAxiosError } from "axios";
import toast from "react-hot-toast";

const api = axios.create({
	baseURL: "https://strapi-store-server.onrender.com/api",
	headers: {
		Accept: "application/json",
		"Content-Type": "application/json",
	},
	timeout: 10000,
});

api.interceptors.response.use(
	(response: AxiosResponse) => {
		return response;
	},
	(error: unknown) => {
		if (isAxiosError(error)) {
			const status = error.response?.status || 500;
			// const data = error.response?.data;
			const errorMessage = error.message || "An unexpected error occurred";

			if (typeof window !== "undefined") {
				if (status && status !== 401 && status !== 403) {
					toast.error(`${status}: ${errorMessage}`);
				}
			}

			return Promise.reject(error);
		}

		return Promise.reject(error);
	},
);

export default api;
