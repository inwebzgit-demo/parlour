import { useEffect, useState } from 'react';
import { ArrowRight, Flower2, Plus } from 'lucide-react';
import { SERVICES } from '../data/parlourData';
import SectionHeader from './SectionHeader';

export default function Services({ onEnquireService }) {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const [isPaused, setIsPaused] = useState(false);

  const activeIdx = SERVICES.findIndex((s) => s.id === activeId);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setActiveId((prev) => {
        const idx = SERVICES.findIndex((s) => s.id === prev);
        return SERVICES[(idx + 1) % SERVICES.length].id;
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="services"
      className="w-full bg-white py-14 sm:py-20 lg:py-24 border-t border-neutral-100 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="Our Services"
          title="Beauty Services We Offer"
          subtitle="Click or tap any service strip to explore our bridal artistry, skin care, hairstyling, and traditional beauty treatments."
        />

        {/* Desktop 3D Expanding Horizontal Accordion */}
        <div
          data-aos="fade-up"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          style={{ perspective: '1300px' }}
          className="hidden lg:flex items-stretch gap-2.5 h-[490px] w-full py-2"
        >
          {SERVICES.map((svc, idx) => {
            const isActive = svc.id === activeId;
            const offset = idx - activeIdx;
            const tiltY = isActive ? 0 : offset < 0 ? 12 : -12;

            return (
              <div
                key={svc.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onClick={() => setActiveId(svc.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(svc.id);
                  }
                }}
                style={{
                  transform: isActive
                    ? 'translateZ(28px) rotateY(0deg)'
                    : `translateZ(-24px) rotateY(${tiltY}deg)`,
                  transformStyle: 'preserve-3d',
                  zIndex: isActive ? 30 : Math.max(1, 20 - Math.abs(offset)),
                }}
                className={`relative rounded-2xl overflow-hidden border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none ${
                  isActive
                    ? 'flex-[5.2] border-[#D81B60]/45 shadow-[0_24px_54px_rgba(216,27,96,0.22)]'
                    : 'flex-[0.75] hover:flex-[0.95] border-[#F3E5EA] bg-[#FFF8FA] shadow-[0_10px_24px_rgba(31,18,24,0.08)]'
                }`}
              >
                {/* Background Photo */}
                <img
                  src={svc.image}
                  alt={svc.alt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover object-[center_20%] transition-all duration-700 ${
                    isActive ? 'scale-100' : 'scale-110 grayscale-[15%] opacity-90'
                  }`}
                />

                {/* Overlay */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#1F1218]/90 via-[#1F1218]/32 to-[#1F1218]/10'
                      : 'bg-gradient-to-t from-[#1F1218]/85 via-[#2A151B]/52 to-[#2A151B]/42 hover:via-[#D81B60]/45'
                  }`}
                />

                {/* Collapsed 3D Vertical Tab Content */}
                {!isActive && (
                  <div className="relative z-10 h-full flex flex-col items-center justify-between py-5 px-2 text-white">
                    <span className="w-7 h-7 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-[11px] font-bold">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    <span
                      className="font-display text-[1.05rem] font-semibold tracking-wide whitespace-nowrap"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                      }}
                    >
                      {svc.title}
                    </span>

                    <span className="w-7 h-7 rounded-full bg-white/15 border border-white/25 flex items-center justify-center">
                      <Plus size={14} />
                    </span>
                  </div>
                )}

                {/* Expanded Active 3D Panel Content */}
                {isActive && (
                  <div className="relative z-10 h-full flex flex-col justify-between p-8 text-white">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 text-[#D81B60] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] shadow-sm">
                        <Flower2 size={12} />
                        {svc.tag}
                      </span>
                      <span className="text-xs font-bold tracking-widest text-white/75">
                        {String(idx + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="max-w-md space-y-3">
                      <h3 className="font-display text-3xl xl:text-4xl font-bold leading-tight">
                        {svc.title}
                      </h3>
                      <p className="text-[14.5px] text-white/90 leading-relaxed">
                        {svc.description}
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEnquireService(svc.title);
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-[#D81B60] hover:bg-[#C2185B] text-white text-[13.5px] font-semibold px-6 py-3 shadow-[0_10px_24px_rgba(216,27,96,0.35)] hover:-translate-y-0.5 transition-all cursor-pointer"
                        >
                          <span>Enquire Now</span>
                          <ArrowRight size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Interactive Accordion Stack */}
        <div className="lg:hidden space-y-3">
          {SERVICES.map((svc, idx) => {
            const isActive = svc.id === activeId;
            return (
              <div
                key={svc.id}
                className={`rounded-2xl overflow-hidden border transition-all duration-300 ${
                  isActive
                    ? 'border-[#D81B60]/40 bg-white shadow-[0_12px_30px_rgba(216,27,96,0.12)]'
                    : 'border-[#F3E5EA] bg-[#FFF8FA]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(svc.id)}
                  aria-expanded={isActive}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        isActive
                          ? 'bg-[#D81B60] text-white'
                          : 'bg-[#FCE4EC] text-[#D81B60]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-lg font-semibold text-[#1F1218] truncate">
                      {svc.title}
                    </span>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isActive
                        ? 'bg-[#FCE4EC] text-[#D81B60] rotate-45'
                        : 'bg-white text-[#5C4F55] border border-[#F3E5EA]'
                    }`}
                  >
                    <Plus size={15} />
                  </span>
                </button>

                {isActive && (
                  <div className="px-4 pb-5 pt-1 space-y-3.5">
                    <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#FFF8FA]">
                      <img
                        src={svc.image}
                        alt={svc.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-[center_20%]"
                      />
                    </div>
                    <p className="text-[13.5px] text-[#5C4F55] leading-relaxed">
                      {svc.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => onEnquireService(svc.title)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D81B60] hover:bg-[#C2185B] text-white text-[13px] font-semibold px-5 py-2.5 transition-colors cursor-pointer"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
