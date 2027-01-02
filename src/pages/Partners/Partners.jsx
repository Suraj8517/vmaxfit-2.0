import { ArrowUpRight, ChartNoAxesCombined, Megaphone, TrendingUp, Users } from "lucide-react";
import insights from "../../assets/images/partner/insights.webp"
import growth from "../../assets/images/partner/growth.webp"
import partner from "../../assets/images/partner/partner.webp"
import brand from "../../assets/images/partner/brand.webp"

// "image" is optional: import a photo and set it on any tile
const benefits = [
  {
    title: "Market insights",
    text: "Unrestricted access to VMax market insights, performance reports and industry use-cases.",
    Icon: ChartNoAxesCombined,
    style: "lg:col-span-7 bg-[#F5F5F7] text-neutral-950",
    image: insights,
  },
  {
    title: "Growth opportunities",
    text: "Access fitness and wellness market snapshots, audience trends and growth opportunities.",
    Icon: TrendingUp,
    style: "lg:col-span-5 bg-[#F5F5F7] text-neutral-950",
    image: growth,
  },
  {
    title: "Brand visibility",
    text: "Increase visibility for your brand, programs and campaigns through the VMax website, newsletters and partner communications.",
    Icon: Megaphone,
    style: "lg:col-span-5 bg-[#F5F5F7] text-neutral-950",
    image: brand,
  },
  {
    title: "Partner network",
    text: "Leverage the VMax platform to bring high-impact wellness and performance initiatives to the forefront for a growing network of fitness brands, studios, coaches and corporate partners.",
    Icon: Users,
    style: "lg:col-span-7 bg-[#F5F5F7] text-neutral-950",
    image: partner,
  },
];

export default function VMaxBenefits() {
  return (
    <section className="bg-white px-4 py-16 md:py-24">
      <div className="mx-auto max-w-[77rem]">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-neutral-600">
              List of members
            </p>
            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-black md:text-6xl">
              Together, we change the world
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#ff7a59] px-6 py-3 font-semibold text-black transition-colors hover:bg-black hover:text-white"
          >
            Partner with us
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {benefits.map(({ title, text, Icon, style, image }) => (
            <li
              key={title}
              className={`flex min-h-[18rem] flex-col justify-between gap-12 rounded-3xl bg-cover bg-center p-8 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none md:p-10 ${style} ${image ? "!text-white" : ""}`}
              style={image ? { backgroundImage: `linear-gradient(rgb(0 0 0 / 0.5), rgb(0 0 0 / 0.8)), url(${image})` } : undefined}
            >
              <Icon className="h-10 w-10 text-[#ff7a59]" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] md:text-3xl">{title}</h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed opacity-80 md:text-lg">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}