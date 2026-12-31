import useInView from "../../../hooks/useInView.js";

// Add your logo files, import them above, and set `logo` on each entry, e.g.
// import acme from "../../../assets/images/brands/acme.png";
// { name: "Acme", logo: acme }
const brands = [
  { name: "Brand one", logo: null },
  { name: "Brand two", logo: null },
  { name: "Brand three", logo: null },
  { name: "Brand four", logo: null },
  { name: "Brand five", logo: null },
];

export default function BrandSection() {
  const [ref, visible] = useInView("0px 0px -10% 0px");

  return (
    <section className="bg-white px-4 py-16">
      <div ref={ref} className="mx-auto max-w-[88rem]">
        <h2 className="text-center text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
          Our brands
        </h2>

        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {brands.map(({ name, logo }, i) => (
            <li
              key={name}
              style={{ transitionDelay: `${i * 100}ms` }}
              className={`grid h-28 w-[calc(50%-0.375rem)] place-items-center rounded-3xl bg-[#F5F5F7] p-6 transition duration-700 ease-out motion-reduce:transition-none sm:w-52 ${
                visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
              }`}
            >
              {logo ? (
                <img src={logo} alt={name} loading="lazy" className="max-h-full max-w-full object-contain" />
              ) : (
                <span className="text-lg font-semibold text-muted">{name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}