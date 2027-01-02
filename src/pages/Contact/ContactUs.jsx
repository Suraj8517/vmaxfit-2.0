import { ArrowUpRight, Briefcase, Mail, MessageCircle, Phone } from "lucide-react";

const HOURS = "Available (Monday - Saturday) 10 AM - 7 PM";

const contacts = [
  { title: "Let's Chat", value: "WhatsApp us", note: HOURS, href: "https://wa.me/917871500851", Icon: MessageCircle, span: "lg:col-span-7" },
  { title: "Call Us", value: "+91 78715 00851", note: HOURS, href: "tel:+917871500851", Icon: Phone, span: "lg:col-span-5" },
  { title: "Customer Queries", value: "care@vmax.fit", href: "mailto:care@vmax.fit", Icon: Mail, span: "lg:col-span-5" },
  { title: "Business Queries", value: "Business@vmax.fit", href: "mailto:Business@vmax.fit", Icon: Briefcase, span: "lg:col-span-7" },
];

const socials = [
  ["Facebook", "fa-facebook", "https://www.facebook.com/people/VMaxFit/100088895970647/"],
  ["Instagram", "fa-instagram", "https://www.instagram.com/vmax.fit/"],
  ["Youtube", "fa-youtube", "https://www.youtube.com/channel/UCCv9a5peh8hP48TyMGislzg"],
  ["Linkedin", "fa-linkedin", "https://in.linkedin.com/company/vmaxwellness"],
];

// Web links open in a new tab; phone and email links don't need to
const external = (href) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

const tile = "rounded-3xl bg-[#F5F5F7] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none";

export default function ContactUs() {
  return (
    <section className="bg-white px-4 py-16 md:py-24">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />

      <div className="mx-auto max-w-[77rem]">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-neutral-600">Happy to help you</p>
        <h1 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-black md:text-6xl">
          We&apos;d love to hear from you
        </h1>
        <h2 className="mt-8 text-2xl font-semibold text-black">Contact Us</h2>
        <p className="mt-2 max-w-2xl text-lg leading-relaxed text-neutral-600">
          Ready to start your fitness journey or have questions about our programs? Get in touch with us—we’re here to
          support you every step of the way!
        </p>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {contacts.map(({ title, value, note, href, Icon, span }) => (
            <li key={title} className={span}>
              <a href={href} {...external(href)} className={`${tile} flex h-full min-h-[18rem] flex-col justify-between gap-12 p-8 md:p-10`}>
                <span className="flex items-start justify-between">
                  <Icon className="h-10 w-10 text-[#ff7a59]" strokeWidth={1.5} aria-hidden="true" />
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-black">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
                <span>
                  <span className="block text-base font-semibold text-neutral-500">{title}</span>
                  <span className="mt-1 block break-words text-2xl font-semibold tracking-[-0.02em] text-neutral-950 md:text-3xl">{value}</span>
                  {note && <span className="mt-3 block text-neutral-600">{note}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-semibold text-black">Social Networks</h2>
        <ul className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {socials.map(([label, icon, href]) => (
            <li key={label}>
              <a href={href} {...external(href)} className={`${tile} flex flex-col items-start gap-8 p-6`}>
                <i className={`fa-brands ${icon} text-3xl text-[#ff7a59]`} aria-hidden="true" />
                <span className="text-xl font-semibold text-neutral-950">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}