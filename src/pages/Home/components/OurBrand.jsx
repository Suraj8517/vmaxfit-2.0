import useInView from "../../../hooks/useInView.js";

import fmc from "../../../assets/images/BRANDS/fitmom.png";
import fdc from "../../../assets/images/BRANDS/fitdad.png";
import fkc from "../../../assets/images/BRANDS/fitkid.png";
import vmax from "../../../assets/images/BRANDS/vmax.png";
import miracle from "../../../assets/images/BRANDS/miracle.png";

const brands = [
  { name: "Brand one", logo: fmc },
  { name: "Brand two", logo: fkc },
  { name: "Brand three", logo: fdc },
  { name: "Brand four", logo: miracle },
  { name: "Brand five", logo: vmax },
];

// Change this to resize every logo
const LOGO_SIZE = "h-14 w-28 sm:h-20 sm:w-36";

// Repeated so one half is wider than the screen, then doubled for a seamless loop
const half = [...brands, ...brands];
const track = [...half, ...half];

export default function BrandSection() {
  const [ref, visible] = useInView("0px 0px -10% 0px");

  return (
    <section className="bg-white px-4 py-16">
      <style>{"@keyframes brand-marquee { to { transform: translateX(-50%); } }"}</style>
      <div
        ref={ref}
        className={`mx-auto max-w-[88rem] transition duration-700 ease-out motion-reduce:transition-none ${
          visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
        }`}
      >
        <h2 className="text-center text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
          Our brands
        </h2>

        {/* The mask fades logos out at both edges */}
        <div className="mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] motion-reduce:[mask-image:none]">
          <ul className="flex w-max animate-[brand-marquee_30s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3">
            {track.map(({ name, logo }, i) => {
              const copy = i >= brands.length;
              return (
                <li
                  key={i}
                  aria-hidden={copy || undefined}
                  className={`mr-12 flex shrink-0 items-center sm:mr-20 ${copy ? "motion-reduce:hidden" : ""}`}
                >
                  {logo ? (
                    <img src={logo} alt={name} className={`${LOGO_SIZE} object-contain`} />
                  ) : (
                    <span className="text-lg font-semibold text-muted">{name}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}