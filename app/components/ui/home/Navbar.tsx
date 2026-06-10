import NavbarCart from "@components/navbar/NavbarCart";
import NavbarLinks from "@components/navbar/NavbarLinks";
import NavbarMenu from "@components/navbar/NavbarMenu";
import ThemeToggleButton from "@components/navbar/ThemeToggle";
import { Link } from "react-router";

export default function Navbar() {
  return (
    <>
      <nav className="bg-base-100">
        <div className="navbar max-w-7xl mx-auto px-4 md:px-6">
          <div className="navbar-start">
            <div className="md:hidden">
              <NavbarMenu />
            </div>

            <div className="flex items-center gap-1 max-md:hidden">
              <Link to={"/"} role="button" className="btn btn-primary text-primary-content">
                COMFY
              </Link>
            </div>
          </div>
          <div className="navbar-center hidden md:block">
            <NavbarLinks />
          </div>
          <div className="navbar-end space-x-2">
            <ThemeToggleButton />
            <NavbarCart />
          </div>
        </div>
      </nav>
    </>
  );
}
