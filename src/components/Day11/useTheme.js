import { createContext, useContext } from "react";

export const ThemeContext = createContext(null);

export default function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme 必须在 ThemeProvider 内使用");
  return ctx;
};
