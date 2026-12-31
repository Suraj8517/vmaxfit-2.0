import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import useInView from "../../../hooks/useInView.js";

// quote: [before, highlight, after]. Only the "plain" card fades before and after.
const stories = [
  {
    theme: "dark",
    name: "Mrs Hanusha Vuppu",
    info: "VMax Wellness member",
    tag: "17 kg · 5 months",
    quote: ["", "I lost 17 kg in just 5 months! The easy-to-follow diet plans and live workouts strengthened me both mentally and physically.", ""],
  },
  {
    theme: "plain",
    name: "Mrs. Sruthi Deepak",
    info: "New Jersey, USA",
    quote: ["This has been a ", "game changer physically, mentally, and emotionally.", " The result I found were amazing afterwards."],
  },
  {
    theme: "accent",
    name: "Mrs Vaishnavi Gambiraopet",
    info: "VMax Wellness member",
    tag: "Fat loss · PCOD",
    quote: ["", "Despite PCOD, I achieved significant fat loss and felt more energetic. This program is not just about weight loss but building a sustainable, healthy lifestyle.", ""],
  },
  {
    theme: "deep",
    name: "Mrs Sukritee Soopal Jadunundun",
    info: "VMax Wellness member",
    tag: "3.6 kg · 1.5 months",
    quote: ["", "In just 1.5 months, I lost 3.6 kg and saw tremendous improvements — no more back pain, hair loss, or bloating.", ""],
  },
];

const themes = {
  dark: { card: "bg-forest text-white", avatar: "bg-white text-forest" },
  plain: { card: "bg-[#F5F5F7] text-ink ring-1 ring-inset ring-black/10", avatar: "bg-ink text-white" },
  accent: { card: "bg-brand text-forest", avatar: "bg-forest text-white" },
  deep: { card: "bg-brand-dark text-white", avatar: "bg-[#F5F5F7] text-brand-dark" },
};

const tile = "flex min-h-[25rem] w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl sm:w-[21.5rem]";

// Fade and rise into place. Visitors who prefer reduced motion see everything at once.
const reveal = (visible) =>
  `transition duration-700 ease-out motion-reduce:transition-none ${
    visible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
  }`;

// Each item starts 120ms after the one before it
const delay = (index) => ({ transitionDelay: `${index * 120}ms` });

function Story({ theme, name, info, tag, quote: [before, highlight, after], visible, index }) {
  const plain = theme === "plain";
  const initials = name.replace(/^Mrs\.?\s+/, "").split(" ").slice(0, 2).map((word) => word[0]).join("");

  const person = (
    <div className="flex items-center gap-3">
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-semibold ${themes[theme].avatar}`} aria-hidden="true">
        {initials}
      </span>
      <p className="text-sm leading-tight">
        <span className="block font-semibold">{name}</span>
        <span className="opacity-70">{info}</span>
      </p>
    </div>
  );

  return (
    <li className={`${tile} justify-between gap-8 p-7 ${themes[theme].card} ${reveal(visible)}`} style={delay(index)}>
      {!plain && person}
      <blockquote className="text-[1.4rem] font-medium leading-snug tracking-[-0.02em]">
        <span className={plain ? "text-muted" : ""}>{before}</span>
        {highlight}
        <span className={plain ? "text-muted" : ""}>{after}</span>
      </blockquote>
      {plain ? person : <p className="text-sm opacity-80">{tag}</p>}
    </li>
  );
}

export default function TestimonialSection() {
  const [ref, visible] = useInView("0px 0px -10% 0px");
  const row = useRef(null);

  // Move by one card
  const move = (direction) => {
    const card = row.current.firstElementChild;
    row.current.scrollBy({ left: direction * (card.offsetWidth + 12), behavior: "smooth" });
  };

  return (
    <section className="px-4 py-16 bg-white">
      <div ref={ref} className="mx-auto max-w-[88rem]">
        <ul ref={row} className="flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden [scrollbar-width:none]">
          <li className={`${tile} bg-[#F5F5F7] ring-1 ring-inset ring-black/10 ${reveal(visible)}`}>
            <div className="flex-1 bg-forest p-7">
              <h2 className="text-[2.5rem] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-brand">
                Improve your health holistically.
              </h2>
            </div>
            <div className="p-7">
              <p className="text-sm font-semibold text-ink">Customer Stories</p>
              <p className="mt-2 text-2xl font-bold leading-tight text-ink">98% Customer Satisfaction Rate</p>
            </div>
          </li>
          {stories.map((story, i) => (
            <Story key={story.name} {...story} visible={visible} index={i + 1} />
          ))}
        </ul>

        <div className={`mt-5 flex items-center justify-between gap-4 ${reveal(visible)}`} style={delay(stories.length + 1)}>
          <p className="text-sm text-muted"></p>
          <div className="flex gap-3">
            {[[-1, ChevronLeft, "Previous story"], [1, ChevronRight, "Next story"]].map(([direction, Icon, label]) => (
              <button
                key={label}
                type="button"
                onClick={() => move(direction)}
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full bg-surface text-ink transition-colors hover:bg-brand"
              >
                <Icon className="h-5 w-5" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}