// app/utils/fetchErrorHelper.ts
import { isAxiosError } from "axios";
import { data } from "react-router";

type NormalizedFetchError = {
  status: number;
  message: string;
  statusText: string;
};

export function fetchErrorHelper(error: unknown): NormalizedFetchError {
  let status: number = 500;
  let message: string = "An unknown error occurred";
  let statusText: string = "Error";

  if (isAxiosError(error)) {
    status = error.status ?? 500;
    message = error.message;
    statusText = error.name;
  }

  if (error instanceof Error) {
    message = error.message;
    statusText = error.name || "Error";
  }

  return {
    status,
    message,
    statusText,
  };
}

export function throwRouteErrorHelper(error: unknown): never {
  const normalized = fetchErrorHelper(error);
  throw data(normalized.message, {
    status: normalized.status,
    statusText: normalized.statusText,
  });
}
