import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";

// These must match the paths in your router
const links = [
  { label: "Home", href: "/" },
  { label: "Our Team", href: "/our-team" },
  {
    label: "Partnership",
    children: [{ label: "List of Members", href: "/list-of-members" }],
  },
  { label: "Careers", href: "/careers" },
  { label: "Contact us", href: "/contact-us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const close = () => setOpen(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Two different limits stop it flickering right at the switch point
    const onScroll = () => setScrolled((was) => window.scrollY > (was ? 10 : 40));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 motion-reduce:transition-none ${scrolled ? "px-3 pt-3" : "px-0 pt-0"}`}
    >
      <div
        className={`mx-auto border backdrop-blur-xl transition-all duration-500 motion-reduce:transition-none ${
          scrolled
            ? "max-w-[68rem] rounded-[2rem] border-neutral-200 bg-white/85 shadow-lg shadow-neutral-900/5"
            : "max-w-[100%] rounded-none border-transparent border-b-neutral-200 bg-white"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[77rem] items-center justify-between gap-4 transition-all duration-500 motion-reduce:transition-none ${
            scrolled ? "h-16 pl-6 pr-2" : "h-20 px-5"
          }`}
        >
          <Link to="/" aria-label="VMax home" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-black">
            <img src={logo} alt="VMax" className="h-8 w-8 object-contain" />
          </Link>

          <nav aria-label="Main" onMouseLeave={() => setHover(null)} className="relative hidden items-center lg:flex">
            {/* Highlight that slides under the hovered link */}
            <span
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 w-28 rounded-full bg-neutral-100 transition duration-300 motion-reduce:transition-none ${
                hover === null ? "opacity-0" : "opacity-100"
              }`}
              style={{ transform: `translateX(${(hover ?? 0) * 100}%)` }}
            />
            {links.map(({ label, href, children }, i) => (
              <div key={label} onMouseEnter={() => setHover(i)} className="group relative w-28">
                {href ? (
                  <NavLink to={href} end className="flex items-center justify-center gap-1 py-2 text-[0.95rem] font-medium text-neutral-800 aria-[current=page]:font-bold aria-[current=page]:text-red-700">
                  {label}
                  {children && <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" aria-hidden="true" />}
                </NavLink>
                ) : (
                  <button type="button" className="flex w-full items-center justify-center gap-1 py-2 text-[0.95rem] font-medium text-neutral-800">
                    {label}
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" aria-hidden="true" />
                  </button>
                )}
                {children && (
                  // pt-3 bridges the gap so the menu stays open while the mouse moves to it
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="w-48 rounded-2xl border border-neutral-200 bg-white p-2 shadow-lg">
                      {children.map((child) => (
                        <NavLink key={child.label} to={child.href} onClick={(e) => e.currentTarget.blur()} className="block rounded-xl px-4 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100">
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact-us"
              className="group hidden items-center gap-3 rounded-full bg-neutral-900 py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 sm:flex"
            >
              Join the network
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-neutral-900 transition-transform group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-12 w-12 place-items-center rounded-full bg-neutral-100 text-neutral-900 lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="px-6 pb-5 lg:hidden">
            {links.map(({ label, href, children }) => (
              <div key={label} className="border-t border-neutral-100">
                {href ? (
                  <NavLink to={href} end onClick={close} className="block py-4 text-xl font-semibold text-neutral-900">
                  {label}
                </NavLink>
                ) : (
                  <p className="py-4 text-xl font-semibold text-neutral-900">{label}</p>
                )}
                {children?.map((child) => (
                  <NavLink key={child.label} to={child.href} onClick={close} className="block pb-4 pl-4 font-medium text-neutral-600">
                    {child.label}
                  </NavLink>
                ))}
              </div>
            ))}
            <Link to="/contact-us" onClick={close} className="mt-2 block rounded-full bg-neutral-900 py-3.5 text-center font-semibold text-white sm:hidden">
              Join the network
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}