const SectionHeader = ({ eyebrow, title, subtitle, light = false }) => {
  return (
    <div>
      <p className={`heading-mono text-xs uppercase tracking-[0.4em] ${light ? "text-sand/60" : "text-ink/60"}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 text-3xl font-semibold ${light ? "text-sand" : "text-ink"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-sm ${light ? "text-sand/70" : "text-ink/70"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
