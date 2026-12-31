import useInView from "../../../hooks/useInView.js";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import app from "../../../assets/images/app.png";
import { photos } from "./helper/AppSectionImports.jsx";
const phoneImage = app; 

function Photo({ src }) {
  return (
    <div className="mr-4 h-44 w-44 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#3b2f28] to-[#a8907c] md:h-64 md:w-64">
      {src && <img src={src} alt="" className="h-full w-full object-cover" />}
    </div>
  );
}

export default function AppSection() {
  const [ref, visible] = useInView("0px 0px -15% 0px");
  const [paused, setPaused] = useState(false);

  return (
    <section className="px-4 py-16 md:py-24">
      <p className="mb-3 text-center text-lg font-semibold text-brand-dark">
        Our Master Piece
      </p>
      <h2 className="mx-auto mb-10 max-w-4xl text-center text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-ink md:text-6xl">
        Your Fitness Journey,
        <br />
        <span className="text-gray-400">Anywhere, Anytime</span><span data-line-end className="ml-1 inline-block h-[18px] w-[18px]" />
      </h2>

      <div
        ref={ref}
        className={`relative mx-auto max-w-[77rem] overflow-hidden bg-surface rounded-[2rem] transition duration-1000 ease-out motion-reduce:transition-none ${
    visible
      ? "translate-y-0 opacity-100"
      : "translate-y-16 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
  }`}
>
        <p className="max-w-[46rem] p-6 text-lg font-semibold leading-snug text-muted md:p-16 md:text-xl">
          <span className="text-ink">Your trusted partner in wellness.</span>{" "}
          Whether you’re focusing on fitness, balancing nutrition, or nurturing
          your emotional well-being, our app supports you through every phase of
          life.
        </p>

        <div className="overflow-hidden">
          <div
            className="marquee flex w-max"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          >
            {/* List repeated twice for a seamless loop */}
            {[...photos, ...photos].map((src, i) => (
              <Photo key={i} src={src} />
            ))}
          </div>
        </div>

        <div className="h-48 md:h-24" />

        {/* Phone */}
        <div className="absolute -bottom-14 left-1/2 h-[20rem] w-40 -translate-x-1/2 rounded-[2.25rem] border-[6px] border-[#c9c9cd] bg-black p-1 shadow-2xl md:left-auto md:right-32 md:h-[31rem] md:w-[19rem] md:translate-x-0 md:rounded-[3rem]">
          <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-gradient-to-b from-[#4a3c32] to-black md:rounded-[2.5rem]">
            {phoneImage && (
              <img src={phoneImage} alt="App workout screen" className="h-full w-full object-cover object-top" />
            )}
            <div className="absolute left-1/2 top-1 h-3 w-10 -translate-x-1/2 rounded-full  bg-[#1a1919] md:h-6 md:w-20" />
                        <div className="absolute left-1/2 md:left-28.5 md:top-1.5 h-5 w-5 -translate-x-1/2 rounded-full  bg-black md:h-5 md:w-5" />

          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play scrolling photos" : "Pause scrolling photos"}
          className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full bg-[#d2d2d7] text-[#515154] motion-reduce:hidden"
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
      </div>
    </section>
  );
}
