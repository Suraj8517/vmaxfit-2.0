import { useEffect, useRef, useState } from "react";
import { Apple, Baby, Brain, Dumbbell, Heart, PersonStanding, Users } from "lucide-react";
import useInView from "../../../hooks/useInView.js";
import momBg from "../../../assets/images/FeatureSection/motherbg.webp";
import well1 from "../../../assets/images/FeatureSection/wellness1.webp";
import well2 from "../../../assets/images/FeatureSection/wellness2.webp";
import well3 from "../../../assets/images/FeatureSection/wellness3.webp";
import well4 from "../../../assets/images/FeatureSection/wellness4.webp";
import family from "../../../assets/images/FeatureSection/fam-friendly.webp"
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Counts from 0 up to the target once "start" is true
function useCount(target, start) {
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

import plate from "../../../assets/images/FeatureSection/nutrition-plate.webp";

function Card({ title, text, wide, bg, corner, children }) {
  const [ref, visible] = useInView("0px 0px -10% 0px");

  const copy = (
    <p className={`font-semibold leading-snug text-muted ${wide ? "p-6 text-lg md:p-14 md:text-xl lg:p-16" : "p-6 text-lg md:p-14 md:pb-10 md:text-xl"}`}>
      <span className={`text-ink ${wide ? "block" : ""}`}>{title}.</span> {text}
    </p>
  );

  return (
    <article
      ref={ref}
      // The white fade keeps the text and numbers readable over a photo
      style={bg && { backgroundImage: `linear-gradient(90deg, rgb(255 255 255 / 0.1) 30%, rgb(255 255 255 / 0.3)), url(${bg})` }}
      className={`relative min-w-0 bg-cover bg-center overflow-hidden rounded-[2rem] bg-surface transition duration-1000 ease-out motion-reduce:transition-none ${
        wide ? "grid items-center lg:col-span-2 lg:min-h-[32rem] lg:grid-cols-2" : "flex flex-col"
      } ${visible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"}`}
    >
      {corner && (
        <img
          src={corner}
          alt=""
          className="pointer-events-none absolute bottom-0 right-0 w-[24rem] max-w-none translate-x-1/2 translate-y-1/2 md:w-[50rem]"
        />
      )}
      {copy}
      <div className="flex flex-1 flex-col justify-center pb-8 md:pb-12 lg:py-10">{children}</div>
    </article>
  );
}

// Large metrics graphic. topImage and bottomImage are optional floating cut-outs (transparent PNG or WebP).
function Metrics({ top, bottom, unit, topImage, bottomImage }) {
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
    <div ref={ref} className="relative mx-auto w-[18rem] tabular-nums md:w-[26rem]">
      <p className="flex items-center justify-center gap-3 text-8xl font-semibold leading-none tracking-[-0.04em] text-ink md:text-9xl">
        {topCount}
        <span ref={heart} className="inline-flex">
          <Heart className="h-14 w-14 fill-brand text-brand md:h-20 md:w-20" aria-hidden="true" />
        </span>
      </p>
      <p className="flex items-start justify-center gap-2 text-8xl font-semibold leading-none tracking-[-0.04em] text-ink md:text-9xl">
        {bottomCount}
        <span className="pt-2 text-5xl text-brand md:text-6xl">{unit}</span>
      </p>
      <div className="relative mt-6 h-5 rounded-full bg-brand/20 ring-4 ring-brand/30" aria-hidden="true">
        <div
          className={`h-full origin-left rounded-full bg-gradient-to-r from-brand-dark to-brand transition-transform duration-[1600ms] ease-out motion-reduce:transition-none ${visible ? "scale-x-100" : "scale-x-0"}`}
        />
        <span
          className="absolute top-1/2 grid h-20 w-20 -translate-y-1/2 place-items-center rounded-full bg-brand-dark text-white ring-8 ring-brand transition-[left] duration-[1600ms] ease-out motion-reduce:transition-none"
          style={{ left: visible ? "calc(100% - 7rem)" : "0%" }}
        >
          <PersonStanding className="h-9 w-9" />
        </span>
      </div>
      {topImage && <img src={topImage} alt="" className="absolute -right-6 -top-10 w-28 md:w-36" />}
      {bottomImage && <img src={bottomImage} alt="" className="absolute -left-6 bottom-6 w-28 md:w-36" />}
    </div>
  );
}

// Import your 4 photos and put them in place of the empty "image" values
const pillars = [
  { label: "Fitness", image: well2, Icon: Dumbbell },
  { label: "Nutrition", image: well1, Icon: Apple },
  { label: "Mental health", image: well3, Icon: Brain },
  { label: "Emotional well-being", image: well4, Icon: Heart },
];

const Pillars = () => (
  <div className="mx-auto grid w-full max-w-[28rem] grid-cols-2 gap-4 px-6">
    {pillars.map(({ label, image, Icon }) => (
      <figure key={label} className="relative aspect-square overflow-hidden rounded-[1.75rem] bg-white">
        {image ? (
          <img src={image} alt="" className="h-full w-full object-cover" />
        ) : (
          <Icon className="absolute inset-0 m-auto h-12 w-12 text-brand" aria-hidden="true" />
        )}
        <figcaption
          className={`absolute inset-x-0 bottom-0 p-3 text-center text-sm font-semibold md:text-base ${
            image ? "bg-gradient-to-t from-black/70 to-transparent pt-10 text-white" : "text-ink"
          }`}
        >
          {label}
        </figcaption>
      </figure>
    ))}
  </div>
);

function Timer() {
  const [ref, visible] = useInView("0px 0px -20% 0px");
  const minutes = useCount(30, visible);

  return (
    <div ref={ref} className="relative mx-auto h-64 w-64 md:h-80 md:w-80">
      <svg viewBox="0 0 200 200" className="h-full w-full stroke-ink" strokeLinecap="round" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <line
            key={i}
            x1="100"
            x2="100"
            y1="10"
            y2={i % 2 ? 12 : 28}
            strokeWidth="10"
            transform={`rotate(${i * 22.5} 100 100)`}
            className={`transition-opacity duration-300 motion-reduce:transition-none ${visible ? "opacity-100" : "opacity-10"}`}
            style={{ transitionDelay: `${i * 100}ms` }}
          />
        ))}
      </svg>
      <p className="absolute inset-0 grid place-content-center text-center font-bold leading-none tabular-nums text-ink">
        <span className="text-7xl md:text-8xl">{minutes}</span>
        <span className="text-3xl md:text-4xl">MIN</span>
      </p>
    </div>
  );
}

const BigIcon = ({ Icon }) => (
  <div className="mx-auto grid h-56 w-56 place-items-center rounded-full bg-white md:h-72 md:w-72">
    <Icon className="h-28 w-28 text-brand md:h-36 md:w-36" strokeWidth={1.25} aria-hidden="true" />
  </div>
);

export default function FeatureSection() {
  return (
    <section className="px-4 py-16 md:py-24">
      <h2 className="mb-10 text-center text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-ink md:text-6xl">
        Wellness that works for you.
        <br />
        And your family.
      </h2>

      <div className="mx-auto grid max-w-[77rem] gap-5 lg:grid-cols-2">
        <Card wide bg={momBg} title="Tailored Fitness for Moms" text="Programs specifically designed for prenatal, postnatal, and busy moms to meet your body’s unique needs and challenges.">
        </Card>
        <Card title="Holistic Wellness" text="A complete approach that combines fitness, nutrition, mental health, and emotional well-being.">
          <Pillars />
        </Card>
        <Card title="Flexible Schedules" text="Workout plans that fit into your life, offering online sessions you can do during naptime or after bedtime.">
          <Timer />
        </Card>
        <Card wide title="Expert Trainers" text="Certified professionals specialising in women’s health, offering personalised guidance throughout every stage of motherhood.">
          <Metrics top="128" bottom="45" unit="MIN" />
        </Card>
        <Card bg={family} title="Family-Friendly Approach" text="Fitness options that let you work out with your kids or focus on family wellness together.">
         
        </Card>
        <Card corner={plate} title="Custom Nutrition Plans" text="Meal plans created to meet your post-pregnancy nutrition needs, helping you stay energised and balanced.">
          <div className="h-66 md:h-72" />
        </Card>
      </div>
    </section>
  );
}