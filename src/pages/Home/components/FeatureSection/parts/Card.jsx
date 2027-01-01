import useInView from "../../../../../hooks/useInView.js";

// "focus" sets which part of the photo stays visible on phones and tablets.
// The white fade keeps the text readable over the photo.
export default function Card({ title, text, wide, bg, focus = "bg-center", corner, children }) {
  const [ref, visible] = useInView("0px 0px -10% 0px");

  const copy = (
    <p className={`font-semibold leading-snug text-muted ${wide ? "p-6 text-lg md:p-10 md:text-xl lg:p-16" : "p-6 text-lg md:p-10 md:text-xl lg:p-14 lg:pb-10"}`}>
      <span className={`text-ink ${wide ? "block" : ""}`}>{title}.</span> {text}
    </p>
  );

  return (
    <article
      ref={ref}
      style={bg && { "--photo": `url(${bg})` }}
      className={`relative flex min-w-0 flex-col overflow-hidden rounded-[2rem] bg-surface transition duration-1000 ease-out motion-reduce:transition-none ${
        bg ? `min-h-[26rem] bg-[image:linear-gradient(180deg,rgb(255_255_255/0.85),rgb(255_255_255/0.5)_30%,transparent_55%),var(--photo)] bg-cover sm:min-h-[30rem] lg:bg-[image:linear-gradient(90deg,rgb(255_255_255/0.1)_30%,rgb(255_255_255/0.3)),var(--photo)] lg:bg-center ${focus} ${wide ? "" : "lg:min-h-0"}` : ""
      } ${wide ? "lg:col-span-2 lg:grid lg:min-h-[32rem] lg:grid-cols-2 lg:items-center" : ""} ${
        visible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
      }`}
    >
      {corner && (
        <img
          src={corner}
          alt=""
          className="pointer-events-none absolute bottom-0 right-0 w-[26rem] max-w-none translate-x-1/2 translate-y-1/2 md:w-[36rem] lg:w-[50rem]"
        />
      )}
      {copy}
      {children && <div className="flex flex-1 flex-col justify-center pb-8 md:pb-10 lg:py-10">{children}</div>}
    </article>
  );
}
