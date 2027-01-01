import momz from "../../assets/images/partner/momz-cradle.jpg"
import love from "../../assets/images/partner/much-love.avif"


const partners = [
  {
    name: "Momz Cradle",
    type: "Maternity Brand",
    badge: "Clothing",
    logo: momz,
    links: [
      ["Instagram", "fa-brands fa-instagram", "https://www.instagram.com/momzcradle/"],
      ["Facebook", "fa-brands fa-facebook", "https://www.facebook.com/MomzCradle/"],
      ["Website", "fa-solid fa-globe", "https://momzcradle.in/"],
    ],
  },
  {
    name: "Much Love Store",
    type: "Clothing Brand",
    badge: "Clothing",
    logo: love,
    links: [
      ["Instagram", "fa-brands fa-instagram", "https://www.instagram.com/muchlovestore/"],
      ["Facebook", "fa-brands fa-facebook", "https://www.facebook.com/muchlovestore"],
      ["YouTube", "fa-brands fa-youtube", "https://www.youtube.com/@MuchLoveStore"],
      ["Website", "fa-solid fa-globe", "https://muchlove.in/"],
    ],
  },
  {
    name: "Little Laughs",
    badge: "Education",
    logo: null, // no logo file, so a text badge is shown
    links: [["Instagram", "fa-brands fa-instagram", "https://www.instagram.com/vahini.thelittlelaughs/?hl=en"]],
  },
];

export default function PartnerSection() {
  return (
    <section className="bg-white px-4 py-16 md:py-4">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
      <header className="mb-10 text-center md:mb-14">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-5xl">Join the VMax Partner Network</h2>
        <p className="mt-3 text-lg text-neutral-600 md:text-xl">All Members</p>
      </header>

      <div className="mx-auto grid max-w-[68rem] gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map(({ name, type, badge, logo, links }) => (
          <article
            key={name}
            className="group flex flex-col rounded-3xl border border-neutral-200 bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none"
          >
            {/* The image is positioned inside this box, so it can never spill out */}
            <div className="relative h-56 overflow-hidden rounded-2xl border border-neutral-100 bg-white">
              {logo ? (
                <img
                  src={logo}
                  alt={`${name} logo`}
                  className="absolute inset-0 h-full w-full object-contain p-6 transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                />
              ) : (
                <span className="absolute inset-0 m-auto grid h-44 w-44 place-items-center rounded-full bg-rose-100 text-center text-3xl font-extrabold leading-tight text-red-700">
                  Little
                  <br />
                  Laughs
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
              <span className="self-start rounded-full bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
                {badge}
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900">{name}</h3>
              {type && <p className="mt-1 text-neutral-600">{type}</p>}

              <div className="mt-auto flex gap-3 pt-5">
                {links.map(([label, icon, href]) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} ${label}`}
                    className="grid h-10 w-10 place-items-center rounded-full bg-neutral-100 text-red-700 transition-colors hover:bg-red-700 hover:text-white"
                  >
                    <i className={icon} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}