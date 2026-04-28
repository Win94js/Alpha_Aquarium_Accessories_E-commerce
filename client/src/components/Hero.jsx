import SectionHeader from "./SectionHeader.jsx";
import Button from "./Button.jsx";

const Hero = () => {
  return (
    <section className="mx-auto mt-10 grid max-w-6xl gap-10 rounded-3xl bg-gradient-to-br from-ocean via-ink to-ink p-10 text-sand md:grid-cols-[1.1fr_0.9fr]">
      <div>
        <SectionHeader
          eyebrow="Clear water. Calm vibes."
          title="Dial in the perfect aquarium environment"
          subtitle="Curated filtration, lighting, and aqua-care accessories built for healthy tanks and effortless maintenance."
          light
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button label="Shop Accessories" variant="solid" />
          <Button label="Build a Bundle" variant="ghost" />
        </div>
      </div>
      <div className="rounded-2xl bg-sand/10 p-6">
        <p className="heading-mono text-xs uppercase tracking-[0.4em] text-sand/60">Live Stock Notes</p>
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-sand/20 p-4">
            <p className="text-lg font-semibold">Filter media restocked</p>
            <p className="text-sm text-sand/70">Mechanical + bio bundles back in stock.</p>
          </div>
          <div className="rounded-xl border border-sand/20 p-4">
            <p className="text-lg font-semibold">Lighting presets</p>
            <p className="text-sm text-sand/70">Automated sunrise-to-moonlight cycles.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
