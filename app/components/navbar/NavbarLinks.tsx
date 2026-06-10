import { NavLink } from "react-router";
import { navLinks } from "./navlinks";
import { useAppSelector } from "@config/store";

export default function NavbarLinks() {
  const user = useAppSelector((state) => state.user.user?.username);

  return (
    <>
      <ul className="flex gap-2">
        {navLinks.map((item) => {
          const { text, link } = item;

          if ((text === "checkout" || text === "orders") && !user) {
            return null;
          }

          return (
            <li key={`nav-${text}`}>
              <NavLink
                to={link}
                className={({ isActive }) =>
                  isActive
                    ? "btn btn-active font-medium capitalize"
                    : "btn btn-ghost font-medium capitalize"
                }
              >
                {text}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </>
  );
}
