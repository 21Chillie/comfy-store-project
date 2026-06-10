import { setTheme } from "@features/themeSlice";
import { Moon, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "~/config/store";

export default function ThemeToggleButton() {
  const currentTheme = useAppSelector((state) => state.theme.theme);
  const dispatch = useAppDispatch();

  return (
    <>
      <button className="btn btn-ghost btn-square" onClick={() => dispatch(setTheme())}>
        {currentTheme === "light" ? <Sun className="size-6" /> : <Moon className="size-6" />}
      </button>
    </>
  );
}
