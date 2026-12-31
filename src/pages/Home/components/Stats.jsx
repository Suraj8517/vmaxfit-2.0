import useInView from "../../../hooks/useInView.js";
import { User, Video, Users } from "lucide-react";

const cards = [
  {
    Icon: User,
    label: "Client Transformations",
    value: "100,000+",
    text: "With 98% Customer Satisfaction Rate & Google Reviews.",
  },
  {
    Icon: Video,
    label: "Live Studio Workouts",
    value: "80+",
    text: "Diverse workouts every day, catering to various Time Zones, Workout Types, and Intensity Levels.",
  },
  {
    Icon: Users,
    label: "Full Time Professionals",
    value: "400+",
    text: "A team assisting the smooth operations of Client Transformations every day.",
  },
];

function Card({ Icon, label, value, text, delay }) {
  const [ref, visible] = useInView("0px 0px -25% 0px");

  return (
    <li ref={ref} className="flex">
      <div
        className={`flex w-full flex-col items-start rounded-3xl bg-surface p-7 transition-all duration-1000 ease-out motion-reduce:transition-none lg:p-9 ${
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-24 scale-95 opacity-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100"
        }`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        <p className="flex items-center gap-2.5 text-base font-semibold text-ink">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black">
            <Icon className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          {label}
        </p>
        <h3 className="mt-5 text-4xl font-bold tracking-[-0.02em] text-ink">
          {value}
        </h3>
        <p className="mt-1 text-lg font-semibold leading-snug text-muted">
          {text}
        </p>
      </div>
    </li>
  );
}

export default function Stats() {
  return (
    <section className="px-6 py-12">
      <ul className="mx-auto grid max-w-[72rem] gap-5 md:grid-cols-3">
        {cards.map((card, i) => (
          <Card key={card.label} {...card} delay={i * 200} />
        ))}
      </ul>
    </section>
  );
}
