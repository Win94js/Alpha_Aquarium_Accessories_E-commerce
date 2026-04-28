const PromoBanner = () => {
  return (
    <section className="mx-auto mt-16 max-w-6xl rounded-3xl bg-teal-500 p-10 text-white">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/70">
            New Arrivals
          </p>
          <h3 className="mt-3 text-2xl font-semibold">20% Off All LED Lights</h3>
          <p className="mt-2 text-sm text-white/80">
            Limited time offer on our entire lighting collection. Create the perfect ambiance for your aquarium.
          </p>
          <button className="mt-6 rounded-xl bg-white px-5 py-2 text-sm font-semibold text-teal-600">
            Shop Now
          </button>
        </div>
        <div className="overflow-hidden rounded-2xl bg-black">
          <img
            className="h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
            alt="Promo fish"
          />
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
