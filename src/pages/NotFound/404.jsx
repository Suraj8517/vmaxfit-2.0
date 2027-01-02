import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const links = [
  { label: "Our Team", to: "/our-team" },
  { label: "List of Members", to: "/list-of-members" },
  { label: "Careers", to: "/careers" },
];

export default function NotFound() {
  return (
    <section className="bg-white px-4 py-10 md:py-16">
      <div className="mx-auto max-w-[77rem]">
        <div className="flex flex-col items-center rounded-3xl bg-[#F5F5F7] px-6 py-16 text-center md:py-24">
          <p aria-hidden="true" className="text-[7rem] font-semibold leading-none tracking-[-0.06em] text-[#ff7a59] md:text-[14rem]">
            404
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-black md:text-5xl">Page not found</h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-600">
            The page you’re looking for has moved or doesn’t exist.
          </p>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <Link to="/" className="rounded-full bg-black px-7 py-3.5 font-semibold text-white transition-colors hover:bg-neutral-700">
              Back to home
            </Link>
            <Link to="/contact-us" className="rounded-full bg-white px-7 py-3.5 font-semibold text-black transition-colors hover:bg-[#ff7a59]">
              Contact us
            </Link>
          </div>
        </div>

        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {links.map(({ label, to }) => (
            <li key={to}>
              <Link
                to={to}
                className="flex items-center justify-between gap-3 rounded-3xl bg-[#F5F5F7] p-6 text-lg font-semibold text-neutral-950 transition-transform hover:-translate-y-1 motion-reduce:transform-none"
              >
                {label}
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#ff7a59]" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}