export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <span className="inline-flex items-center gap-2 text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20">
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        {"<" + eyebrow + " />"}
      </span>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight">
        {title}
      </h2>
      <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full mx-auto mb-8" />
      {subtitle && (
        <p className="text-text-muted max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}