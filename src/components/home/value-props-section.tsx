const props = [
  {
    title: "Complimentary shipping",
    body: "Tracked delivery on orders over $120. Discreet packaging, signature optional.",
  },
  {
    title: "30-day returns",
    body: "Changed your mind? Send it back unworn with tags. Refunds processed within 5 business days.",
  },
  {
    title: "Secure checkout",
    body: "Encrypted payments and fraud monitoring. We never store your full card details on our servers.",
  },
  {
    title: "Concierge fit help",
    body: "Not sure on sizing? Our team replies within hours with measurements and styling notes.",
  },
];

export function ValuePropsSection() {
  return (
    <section className="rounded-3xl border border-black/10 bg-white px-6 py-10">
      <p className="text-xs tracking-[0.28em] text-black/55">WHY MONO</p>
      <h2 className="mt-3 max-w-xl text-2xl font-semibold tracking-tight md:text-3xl">
        A store experience built around clarity and care.
      </h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {props.map((item) => (
          <article key={item.title} className="rounded-2xl border border-black/10 bg-[#faf9f6] p-5">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-black">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-black/60">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
