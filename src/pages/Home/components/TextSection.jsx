import useInView from "../../../hooks/useInView.js";

const Strong = ({ children }) => (
  <span className="text-forest">{children}</span>
);

// [text, isStrong]
const segments = [
  ["The Best ", false],
  ["Holistic Healthcare Platform", true],
  [" with ", false],
  ["Registered Dietitians", true],
  [", and ", false],
  ["Fitness Instructors", true],
  [
    " Delivering Therapeutic Nutrition and Personalized Fitness Plan to help you achieve all of your Health Goals.",
    false,
  ],
];

// Group into words, so punctuation stays attached to the word before it
const words = segments.reduce(
  (list, [text, strong]) => {
    text.split(/(\s+)/).forEach((piece) => {
      if (!piece) return;
      if (/^\s+$/.test(piece)) list.push([]);
      else list[list.length - 1].push({ piece, strong });
    });
    return list;
  },
  [[]]
);

export default function TextSection() {
  const [ref, visible] = useInView("0px 0px -30% 0px");

  return (
    <section className="px-6 py-20 md:py-22">
      <div
        ref={ref}
        className={`mx-auto max-w-[62rem] space-y-10 text-center text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-black md:space-y-12 md:text-[2.125rem] ${
          visible ? "is-visible" : ""
        }`}
      >
        <p className="text-balance">
          {words.map((word, i) => (
            <span key={i}>
              <span
                className="rise-word"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {word.map(({ piece, strong }, j) =>
                  strong ? (
                    <Strong key={j}>{piece}</Strong>
                  ) : (
                    <span key={j}>{piece}</span>
                  )
                )}
              </span>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
