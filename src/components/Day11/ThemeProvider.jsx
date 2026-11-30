// src/components/Day11/ThemeProvider.jsx
import {
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import useLocalStorage from "../Day10/useLocalStorage";
import { ThemeContext } from "./useTheme";   // ← 从新文件拿 Context

const getSystemTheme = () =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
const ThemeProvider = ({ children }) => {
  // mode：用户的选择，三态。存 localStorage，刷新后保留
  const [mode, setMode] = useLocalStorage("theme", "system");

  // 系统当前主题，仅 system 模式下用；监听它的变化
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setSystemTheme(e.matches ? "dark" : "light");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // 实际生效的主题
  const resolved = mode === "system" ? systemTheme : mode;

  // 唯一的副作用：把结果写到 <html>，CSS 变量自动跟着变
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolved;
    root.style.colorScheme = resolved; // 让滚动条/表单控件同步
  }, [resolved]);

  // 二态切换：light <-> dark。想切回「跟随系统」就调 setMode('system')
  const toggle = useCallback(() => {
    setMode(resolved === "dark" ? "light" : "dark");
  }, [resolved, setMode]);

  const value = useMemo(
    () => ({ mode, resolved, setMode, toggle }),
    [mode, resolved, setMode, toggle]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export default ThemeProvider