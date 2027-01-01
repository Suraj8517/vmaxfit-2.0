import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "../assets/images/logo.png";

// Change these to match your pages or section ids
const links = [
  { label: "Home", href: "/" },
  { label: "Brands", href: "#brands" },
  { label: "Partners", href: "#partners" },
  { label: "Contact", href: "#contact" },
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
          <a href="/" aria-label="VMax home" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-black">
            <img src={logo} alt="VMax" className="h-8 w-8 object-contain" />
          </a>

          <nav aria-label="Main" onMouseLeave={() => setHover(null)} className="relative hidden items-center md:flex">
            {/* Highlight that slides under the hovered link */}
            <span
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 w-28 rounded-full bg-neutral-100 transition duration-300 motion-reduce:transition-none ${
                hover === null ? "opacity-0" : "opacity-100"
              }`}
              style={{ transform: `translateX(${(hover ?? 0) * 100}%)` }}
            />
            {links.map(({ label, href }, i) => (
              <a
                key={label}
                href={href}
                onMouseEnter={() => setHover(i)}
                className="relative w-28 py-2 text-center text-[0.95rem] font-medium text-neutral-800"
              >
                <span className="relative">{label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#partners"
              className="group hidden items-center gap-3 rounded-full bg-neutral-900 py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 sm:flex"
            >
              Join the network
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-neutral-900 transition-transform group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-12 w-12 place-items-center rounded-full bg-neutral-100 text-neutral-900 md:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Mobile" className="px-6 pb-5 md:hidden">
            {links.map(({ label, href }) => (
              <a key={label} href={href} onClick={close} className="block border-t border-neutral-100 py-4 text-xl font-semibold text-neutral-900">
                {label}
              </a>
            ))}
            <a href="#partners" onClick={close} className="mt-2 block rounded-full bg-neutral-900 py-3.5 text-center font-semibold text-white sm:hidden">
              Join the network
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}