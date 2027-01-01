import { Apple, Brain, Dumbbell, Heart } from "lucide-react";
import well1 from "../../../../../assets/images/FeatureSection/wellness1.webp";
import well2 from "../../../../../assets/images/FeatureSection/wellness2.webp";
import well3 from "../../../../../assets/images/FeatureSection/wellness3.webp";
import well4 from "../../../../../assets/images/FeatureSection/wellness4.webp";

const pillars = [
  { label: "Fitness", image: well2, Icon: Dumbbell },
  { label: "Nutrition", image: well1, Icon: Apple },
  { label: "Mental health", image: well3, Icon: Brain },
  { label: "Emotional well-being", image: well4, Icon: Heart },
];

export default function Pillars() {
  return (
    <div className="mx-auto grid w-full max-w-[28rem] grid-cols-2 gap-3 px-4 md:gap-4 md:px-6">
      {pillars.map(({ label, image, Icon }) => (
        <figure key={label} className="relative aspect-square overflow-hidden rounded-3xl bg-white">
          {image ? (
            <img src={image} alt="" className="h-full w-full object-cover" />
          ) : (
            <Icon className="absolute inset-0 m-auto h-12 w-12 text-brand" aria-hidden="true" />
          )}
          <figcaption
            className={`absolute inset-x-0 bottom-0 p-3 text-center text-sm font-semibold leading-tight md:text-base ${
              image ? "bg-gradient-to-t from-black/70 to-transparent pt-10 text-white" : "text-ink"
            }`}
          >
            {label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
