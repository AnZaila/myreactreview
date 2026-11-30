import { useEffect } from "react";
import { useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });
  //
  const getValue = () => localStorage.getItem(key);
  //
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // 隐私模式或额度满了，忽略
    }
  }, [key, value]);
  return [value, setValue, getValue];
}
