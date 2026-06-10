import Loading from "~/components/Loading";
import Header from "@components/ui/home/Header";
import Navbar from "@components/ui/home/Navbar";
import { Outlet, useNavigation } from "react-router";

export default function MainLayout() {
  const navigation = useNavigation();
  const isNavigating = Boolean(navigation.location);

  return (
    <>
      <div className="bg-base-200 flex min-h-screen w-screen flex-col">
        <Header />
        <Navbar />

        <main className="flex-1">{isNavigating ? <Loading /> : <Outlet />}</main>
      </div>
    </>
  );
}
