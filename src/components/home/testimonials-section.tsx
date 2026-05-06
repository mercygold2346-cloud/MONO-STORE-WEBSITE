const TESTIMONIALS = [
  {
    name: "Amara N.",
    role: "Loyal customer",
    quote:
      "The fabric quality is excellent and delivery was fast. I bought two outfits and both fit perfectly.",
  },
  {
    name: "Daniel K.",
    role: "First-time buyer",
    quote:
      "Clean store design, smooth checkout, and products look exactly like the photos. I will order again.",
  },
  {
    name: "Chioma E.",
    role: "Frequent shopper",
    quote:
      "I like how easy it is to find styles by category. Customer support also helped me quickly with sizing.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="testimonials-section rounded-3xl border border-black/10 bg-white p-6">
      <div className="mb-5">
        <p className="text-xs tracking-[0.25em] text-black/55">TESTIMONIALS</p>
        <h2 className="mt-2 text-2xl font-semibold">What customers are saying</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <article key={item.name} className="testimonial-card rounded-2xl border border-black/10 bg-[#faf7f2] p-5">
            <p className="testimonial-quote text-sm leading-6 text-black/75">"{item.quote}"</p>
            <div className="mt-4 border-t border-black/10 pt-3">
              <p className="testimonial-name text-sm font-semibold">{item.name}</p>
              <p className="testimonial-role text-xs text-black/55">{item.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
