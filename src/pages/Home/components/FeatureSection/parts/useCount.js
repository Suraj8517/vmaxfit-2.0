import { useEffect, useState } from "react";
import reducedMotion from "./reducedMotion.js";

// Counts from 0 up to the target once "start" is true
export default function useCount(target, start) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    if (reducedMotion()) return setCount(target);
    let frame;
    let begin;
    const tick = (now) => {
      begin ??= now;
      const progress = Math.min((now - begin) / 1600, 1);
      setCount(Math.round(target * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);

  return count;
}
