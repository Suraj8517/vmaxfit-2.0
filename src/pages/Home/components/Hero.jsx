import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import bgVideo from "../../../assets/videos/bg.mp4";
import bgPoster from "../../../assets/images/bg-poster.webp";
import logo from "../../../assets/images/logo.png";
gsap.registerPlugin(useGSAP);

export default function Hero() {
  const root = useRef(null);
  const video = useRef(null);
  const zoom = useRef(null);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".js-media", { opacity: 0, duration: 1.2 })
          .from(".js-brand", { y: 20, opacity: 0, duration: 0.6 }, "-=0.6")
          .from(".js-line", { yPercent: 110, duration: 0.9, stagger: 0.12 }, "-=0.3")
          .from(".js-text", { y: 20, opacity: 0, duration: 0.6, stagger: 0.15 }, "-=0.5")
          .from(".js-cta", { scale: 0.8, opacity: 0, duration: 0.5, ease: "back.out(1.7)" }, "-=0.4");

        zoom.current = gsap.to(".js-media", {
          scale: 1.08,
          duration: 12,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
    },
    { scope: root }
  );

  // Keeps the video and the background zoom in step with the button
  useGSAP(
    () => {
      zoom.current?.paused(paused);
      const el = video.current;
      if (!el) return;

      if (paused) {
        el.pause();
      } else {
        el.muted = true; // autoplay requires muted
        el.play().catch((err) => {
          if (err.name === "NotAllowedError") setPaused(true); // browser blocked it
        });
      }
    },
    { dependencies: [paused] }
  );

  return (
    <section ref={root} className="relative min-h-[max(660px,95svh)] overflow-hidden text-white">
      {/* The gradient shows if the video and poster both fail to load */}
      <div className="js-media absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,#7a5a40,#241c18_55%,#0a0a0a)]">
        <video
          ref={video}
          className="h-full w-full object-cover"
          src={bgVideo}
          poster={bgPoster}
          preload="auto"
          muted
          loop
          playsInline
          autoPlay={!paused}
          onError={(e) => console.warn("Video error:", e.currentTarget.error)}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play background motion" : "Pause background motion"}
        className="absolute right-6 top-6 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-white/80 text-neutral-700 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
          {paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 5h4v14H6zM14 5h4v14h-4z" />}
        </svg>
      </button>

      <div className="relative flex min-h-[inherit] max-w-5xl flex-col justify-end px-6 pb-16 pt-24 sm:px-[10%] lg:ml-[8%] lg:px-[4%]">
        <div className="js-brand flex items-center gap-0.5 text-2xl sm:text-3xl">
          <img src={logo} alt="" className="h-[.9em] w-auto brightness-0 invert" />
          <span className="font-light leading-none tracking-[-0.02em] text-xl">VMax</span>
        </div>
        <h1 className="mt-3 text-[clamp(2.5rem,5.2vw,6rem)] font-bold leading-[0.8] tracking-[-0.035em]">
          {["Your Holistic", "Wellness Partner"].map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <span className="js-line block">{line}</span>
            </span>
          ))}
        </h1>
        <p className="js-text mt-4 text-xl font-medium text-brand sm:text-2xl">
          Simple. Personalised. Sustainable
        </p>
        <div className="js-cta mt-8">
          <a
            href="#trial"
            className="inline-block rounded-full bg-brand px-10 py-5 text-xl font-medium text-neutral-900 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}