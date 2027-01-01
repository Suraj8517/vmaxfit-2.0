import { useEffect, useRef } from "react";
import { Heart, PersonStanding } from "lucide-react";
import useInView from "../../../../../hooks/useInView.js";
import useCount from "./useCount.js";
import reducedMotion from "./reducedMotion.js";

// Large metrics graphic. topImage and bottomImage are optional floating cut-outs (transparent PNG or WebP).
export default function Metrics({ top, bottom, unit, topImage, bottomImage }) {
  const [ref, visible] = useInView("0px 0px -20% 0px");
  const topCount = useCount(Number(top), visible);
  const bottomCount = useCount(Number(bottom), visible);
  const heart = useRef(null);

  // Heartbeat, running while the graphic has been seen
  useEffect(() => {
    if (!visible || reducedMotion()) return;
    const beat = heart.current.animate(
      [1, 1.25, 1, 1.15, 1, 1].map((v) => ({ transform: `scale(${v})` })),
      { duration: 1100, iterations: Infinity }
    );
    return () => beat.cancel();
  }, [visible]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[18rem] tabular-nums md:max-w-[26rem]">
      <p className="flex items-center justify-center gap-3 text-7xl font-semibold leading-none tracking-[-0.04em] text-ink md:text-9xl">
        {topCount}
        <span ref={heart} className="inline-flex">
          <Heart className="h-12 w-12 fill-brand text-brand md:h-20 md:w-20" aria-hidden="true" />
        </span>
      </p>
      <p className="flex items-start justify-center gap-2 text-7xl font-semibold leading-none tracking-[-0.04em] text-ink md:text-9xl">
        {bottomCount}
        <span className="pt-2 text-4xl text-brand md:text-6xl">{unit}</span>
      </p>
      <div className="relative mx-6 mt-10 h-5 rounded-full bg-brand/20 ring-4 ring-brand/30 md:mx-0" aria-hidden="true">
        <div
          className={`h-full origin-left rounded-full bg-gradient-to-r from-brand-dark to-brand transition-transform duration-[1600ms] ease-out motion-reduce:transition-none ${visible ? "scale-x-100" : "scale-x-0"}`}
        />
        <span
          className="absolute top-1/2 grid h-16 w-16 -translate-y-1/2 place-items-center rounded-full bg-brand-dark text-white ring-8 ring-brand transition-[left] duration-[1600ms] ease-out motion-reduce:transition-none md:h-20 md:w-20"
          style={{ left: visible ? "calc(100% - 5rem)" : "0%" }}
        >
          <PersonStanding className="h-8 w-8 md:h-9 md:w-9" />
        </span>
      </div>
      {topImage && <img src={topImage} alt="" className="absolute -right-6 -top-10 w-28 md:w-36" />}
      {bottomImage && <img src={bottomImage} alt="" className="absolute -left-6 bottom-6 w-28 md:w-36" />}
    </div>
  );
}
