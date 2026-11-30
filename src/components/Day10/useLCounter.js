import { useRef } from "react";
import { useEffect } from "react";
import { useState } from "react";

export default function useCOunter(number = 10) {
  const [count, setCount] = useState(0);
  //
  const timer = useRef(null);
  //
  const startCountDown = () => {
    if (count > 0) return;
    setCount(() => number);
    timer.current = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          clearInterval(timer.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };
  useEffect(() => {
    return () => clearInterval(timer.current);
  }, []);
  return [count, startCountDown];
}
