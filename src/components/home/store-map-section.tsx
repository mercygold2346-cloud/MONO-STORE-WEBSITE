export function StoreMapSection() {
  return (
    <section className="rounded-3xl border border-black/10 bg-white p-6">
      <div className="mb-5">
        <p className="text-xs tracking-[0.25em] text-black/55">STORE LOCATION</p>
        <h2 className="mt-2 text-2xl font-semibold">Visit MONO STORE</h2>
        <p className="mt-2 text-sm text-black/65">
          Find us in Lagos. You can use the live map below to open directions.
        </p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-black/10">
        <iframe
          title="MONO STORE map"
          src="https://www.google.com/maps?q=Lagos%20Nigeria&output=embed"
          className="h-[340px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
