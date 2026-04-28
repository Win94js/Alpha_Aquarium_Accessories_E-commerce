const FeatureRow = () => {
  const features = [
    { title: "Premium Quality", subtitle: "All products tested and certified for aquarium use" },
    { title: "Best Prices", subtitle: "Competitive pricing with price match guarantee" },
    { title: "Fast Shipping", subtitle: "Free shipping on orders over $50" }
  ];

  return (
    <section className="mx-auto mt-14 max-w-6xl">
      <div className="grid gap-6 md:grid-cols-3">
        {features.map((item) => (
          <div key={item.title} className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-600">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h4 className="mt-3 text-sm font-semibold text-ink">{item.title}</h4>
            <p className="mt-1 text-xs text-slate-500">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureRow;
