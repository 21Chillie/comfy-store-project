import { Link, Outlet } from "react-router";
import { ArrowLeft } from "lucide-react";

export default function AuthLayout() {
  return (
    <>
      <main className="flex justify-center items-center h-screen w-screen flex-col px-4 md:px-6 gap-4">
        <Link to={"/"} className="flex w-full max-w-md items-center group hover:text-primary">
          <ArrowLeft className="size-4" />
          <p className="text-base group-hover:ml-2 transition-all">Back to home</p>
        </Link>

        <Outlet />
      </main>
    </>
  );
}
