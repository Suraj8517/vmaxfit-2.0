import { useEffect, useState } from "react";
import useInView from "../../../../../hooks/useInView.js";
import reducedMotion from "./reducedMotion.js";

const BARS = 16;
const MINUTES = 30;
const SPEED = 150; // ms per bar, higher is slower

export default function Timer() {
  const [ref, visible] = useInView("0px 0px -20% 0px");
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!visible) return;

    // No looping for people who prefer reduced motion: show the full dial
    if (reducedMotion()) {
      setStep(BARS);
      return;
    }

    const id = setInterval(() => setStep((s) => (s + 1) % (BARS * 2)), SPEED);
    return () => clearInterval(id);
  }, [visible]);

  // Steps 0–16 show bars first to last, steps 17–31 hide them first to last
  const filling = step <= BARS;
  const count = filling ? step : BARS * 2 - step;
  const minutes = Math.round((count / BARS) * MINUTES);

  return (
    <div ref={ref} className="relative mx-auto h-56 w-56 md:h-80 md:w-80">
      <svg viewBox="0 0 200 200" className="h-full w-full stroke-ink" strokeLinecap="round" aria-hidden="true">
        {Array.from({ length: BARS }, (_, i) => {
          const on = filling ? i < step : i >= step - BARS;
          return (
            <line
              key={i}
              x1="100"
              x2="100"
              y1="10"
              y2={i % 2 ? 12 : 28}
              strokeWidth="10"
              transform={`rotate(${i * (360 / BARS)} 100 100)`}
              className={`transition-opacity duration-150 motion-reduce:transition-none ${on ? "opacity-100" : "opacity-10"}`}
            />
          );
        })}
      </svg>
      <p className="absolute inset-0 grid place-content-center text-center font-bold leading-none tabular-nums text-ink">
        <span className="sr-only">{MINUTES} minutes</span>
        <span aria-hidden="true" className="text-7xl md:text-8xl">{minutes}</span>
        <span aria-hidden="true" className="text-3xl md:text-4xl">MIN</span>
      </p>
    </div>
  );
}
