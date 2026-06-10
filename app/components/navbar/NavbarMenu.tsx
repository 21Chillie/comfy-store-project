import { Menu } from "lucide-react";
import { NavLink } from "react-router";
import { navLinks } from "./navlinks";
import { useAppSelector } from "@config/store";

export default function NavbarMenu() {
  const user = useAppSelector((state) => state.user.user?.username);

  return (
    <>
      <div className="dropdown">
        <button tabIndex={0} type="button" className="btn btn-ghost btn-square">
          <Menu className="size-6" />
        </button>
        <ul
          tabIndex={-1}
          className="menu dropdown-content bg-base-100 border border-base-300 rounded-box z-1 mt-1 w-52 p-2 shadow"
        >
          {navLinks.map((item) => {
            const { text, link } = item;

            if ((text === "checkout" || text === "orders") && !user) {
              return null;
            }

            return (
              <li key={`menu-${link}`}>
                <NavLink
                  to={link}
                  role="navigation"
                  className={({ isActive }) =>
                    isActive
                      ? "btn btn-block flex justify-start capitalize text-primary font-medium"
                      : "btn btn-ghost flex justify-start capitalize font-medium"
                  }
                >
                  {text}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
