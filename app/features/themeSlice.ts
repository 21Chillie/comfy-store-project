import { createSlice } from "@reduxjs/toolkit";

export type ThemeType = {
  theme: "light" | "dark";
};

const initialState: ThemeType = {
  theme: "light",
};

const getLocalTheme = (): ThemeType["theme"] => {
  if (typeof window === "undefined") return "light";

  const localTheme = window.localStorage.getItem("theme") as ThemeType["theme"];
  if (localTheme === "dark" || localTheme === "light") return localTheme;

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    getInitialTheme: (state) => {
      const htmlEl = window.document.documentElement;
      const currentTheme = getLocalTheme();

      state.theme = currentTheme;
      localStorage.setItem("theme", currentTheme);
      htmlEl.setAttribute("data-theme", currentTheme);
    },

    setTheme: (state) => {
      const htmlEl = window.document.documentElement;
      const selectedTheme: ThemeType["theme"] = state.theme === "dark" ? "light" : "dark";

      localStorage.setItem("theme", selectedTheme);
      state.theme = selectedTheme;
      htmlEl.setAttribute("data-theme", selectedTheme);
    },
  },
});

export const { getInitialTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
