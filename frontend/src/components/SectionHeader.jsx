export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12 reveal">
      {eyebrow && (
        <span className="inline-block text-[11px] font-bold tracking-[0.18em] uppercase text-[#D81B60] mb-2">
          {eyebrow}
        </span>
      )}
      <h2 className="heading-flanked font-display text-[clamp(1.85rem,3vw,2.45rem)] font-semibold text-[#1F1218] leading-tight mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[14.5px] text-[#7C6D73] leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
