import { ShieldX } from "lucide-react";
import { isRouteErrorResponse, useRouteError } from "react-router";

export function ErrorPage() {
  const error = useRouteError();

  let status: number = 500;
  let statusText: string = "Oops!";
  let message: string = "Unexpected error occurred";

  if (isRouteErrorResponse(error)) {
    status = error.status;
    statusText = error.statusText;
    message = error.data;
  } else if (error instanceof Error) {
    status = 500;
    statusText = error.name;
    message = error.message;
  }

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center text-center">
      <ShieldX className="text-error size-12" />
      <h3 className="my-2 text-3xl font-bold tracking-tight">{statusText}</h3>
      <p className="text-base-content/85 max-w-md text-base leading-relaxed text-pretty">
        {message}
      </p>
    </div>
  );
}
