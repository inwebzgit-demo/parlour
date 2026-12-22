import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { GALLERY_FILTERS, GALLERY_ITEMS } from '../data/parlourData';
import SectionHeader from './SectionHeader';
import LightboxModal from './LightboxModal';

export default function Gallery({ onEnquireService }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const total = visibleItems.length;
  const safeIndex = total > 0 ? activeIndex % total : 0;
  const prev2Idx = total > 3 ? (safeIndex - 2 + total) % total : safeIndex;
  const prevIdx = total > 1 ? (safeIndex - 1 + total) % total : safeIndex;
  const nextIdx = total > 1 ? (safeIndex + 1) % total : safeIndex;
  const next2Idx = total > 4 ? (safeIndex + 2) % total : safeIndex;

  useEffect(() => {
    if (isPaused || lightboxIndex !== null || total <= 1) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % total);
    }, 2600);
    return () => clearInterval(timer);
  }, [isPaused, lightboxIndex, total]);

  const currentItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  const handleBookLook = (serviceName) => {
    setLightboxIndex(null);
    onEnquireService(serviceName);
  };

  const handlePrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section id="gallery" className="w-full bg-white py-14 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="Our Work Gallery"
          title="Our Beauty Transformations"
          subtitle="Explore our makeup styles, bridal looks and beauty work."
        />

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap justify-center gap-2.5 mb-12"
          data-aos="fade-right"
          role="tablist"
          aria-label="Filter gallery by style"
        >
          {GALLERY_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setActiveIndex(0);
                  setLightboxIndex(null);
                }}
                className={`px-4 sm:px-5 py-2 rounded-full text-[12.5px] sm:text-[13px] font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#D81B60] text-white border-[#D81B60] shadow-[0_6px_16px_rgba(216,27,96,0.22)]'
                    : 'bg-white text-[#5C4F55] border-[#F3E5EA] hover:border-[#D81B60]/50 hover:text-[#D81B60]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Automatic Lookbook Carousel (6 images, auto-advances every 2.6s) */}
        {total > 0 && (
          <div
            data-aos="fade-left"
            data-aos-delay="100"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative"
          >
            <div className="flex items-center justify-center gap-2.5 sm:gap-5 lg:gap-6 xl:gap-8 py-4">
              {/* Far-Left Tilted Card (5-card view on lg+) */}
              {total > 3 && (
                <button
                  type="button"
                  onClick={() => setActiveIndex(prev2Idx)}
                  aria-label={`View look: ${visibleItems[prev2Idx].title}`}
                  className="hidden lg:flex flex-col items-center w-[155px] xl:w-[185px] shrink-0 -rotate-6 scale-90 opacity-75 hover:opacity-100 hover:scale-95 transition-all duration-300 cursor-pointer group"
                >
                  <div className="w-full aspect-[3/3.8] rounded-2xl overflow-hidden bg-[#FFF8FA] border border-[#F3E5EA] shadow-[0_12px_28px_rgba(31,18,24,0.08)]">
                    <img
                      src={visibleItems[prev2Idx].src}
                      alt={visibleItems[prev2Idx].alt}
                      style={{
                        objectPosition: visibleItems[prev2Idx].objectPosition || 'center 20%',
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-3 font-display text-[14px] font-semibold text-[#1F1218] leading-snug line-clamp-1">
                    {visibleItems[prev2Idx].title}
                  </span>
                  <span className="text-[10px] font-medium text-[#7C6D73] mt-0.5 line-clamp-1">
                    {visibleItems[prev2Idx].catLabel}
                  </span>
                </button>
              )}

              {/* Left Tilted Card (shown on mobile & desktop!) */}
              {total > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={`Previous look: ${visibleItems[prevIdx].title}`}
                  className="flex flex-col items-center w-[98px] sm:w-[170px] md:w-[205px] lg:w-[195px] xl:w-[235px] shrink-0 -rotate-3 scale-95 opacity-88 hover:opacity-100 hover:scale-100 transition-all duration-300 cursor-pointer group"
                >
                  <div className="w-full aspect-[3/3.8] rounded-xl sm:rounded-2xl overflow-hidden bg-[#FFF8FA] border border-[#F3E5EA] shadow-[0_14px_34px_rgba(31,18,24,0.10)]">
                    <img
                      src={visibleItems[prevIdx].src}
                      alt={visibleItems[prevIdx].alt}
                      style={{
                        objectPosition: visibleItems[prevIdx].objectPosition || 'center 20%',
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-2.5 sm:mt-3.5 font-display text-[12px] sm:text-[15.5px] font-semibold text-[#1F1218] leading-snug line-clamp-1">
                    {visibleItems[prevIdx].title}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-medium text-[#7C6D73] mt-0.5 line-clamp-1">
                    {visibleItems[prevIdx].catLabel}
                  </span>
                </button>
              )}

              {/* Center Upright Featured Card */}
              <button
                type="button"
                onClick={() => setLightboxIndex(safeIndex)}
                className="flex flex-col items-center w-[155px] sm:w-[230px] md:w-[270px] lg:w-[250px] xl:w-[290px] shrink-0 z-10 cursor-pointer group"
              >
                <div className="relative w-full aspect-[3/3.9] rounded-xl sm:rounded-2xl overflow-hidden bg-[#FFF8FA] border-2 border-white shadow-[0_24px_54px_rgba(216,27,96,0.16)] ring-1 ring-[#F3E5EA]">
                  <img
                    key={visibleItems[safeIndex].id}
                    src={visibleItems[safeIndex].src}
                    alt={visibleItems[safeIndex].alt}
                    style={{
                      objectPosition: visibleItems[safeIndex].objectPosition || 'center 20%',
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/95 text-[#D81B60] flex items-center justify-center shadow-sm opacity-90 group-hover:scale-110 transition-transform">
                    <Maximize2 size={14} />
                  </span>
                </div>
                <span className="mt-3 sm:mt-4 font-display text-[15px] sm:text-xl font-semibold text-[#1F1218] leading-snug text-center line-clamp-1">
                  {visibleItems[safeIndex].title}
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-[#D81B60] mt-0.5">
                  {visibleItems[safeIndex].catLabel}
                </span>
              </button>

              {/* Right Tilted Card (shown on mobile & desktop!) */}
              {total > 2 && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={`Next look: ${visibleItems[nextIdx].title}`}
                  className="flex flex-col items-center w-[98px] sm:w-[170px] md:w-[205px] lg:w-[195px] xl:w-[235px] shrink-0 rotate-3 scale-95 opacity-88 hover:opacity-100 hover:scale-100 transition-all duration-300 cursor-pointer group"
                >
                  <div className="w-full aspect-[3/3.8] rounded-xl sm:rounded-2xl overflow-hidden bg-[#FFF8FA] border border-[#F3E5EA] shadow-[0_14px_34px_rgba(31,18,24,0.10)]">
                    <img
                      src={visibleItems[nextIdx].src}
                      alt={visibleItems[nextIdx].alt}
                      style={{
                        objectPosition: visibleItems[nextIdx].objectPosition || 'center 20%',
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-2.5 sm:mt-3.5 font-display text-[12px] sm:text-[15.5px] font-semibold text-[#1F1218] leading-snug line-clamp-1">
                    {visibleItems[nextIdx].title}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-medium text-[#7C6D73] mt-0.5 line-clamp-1">
                    {visibleItems[nextIdx].catLabel}
                  </span>
                </button>
              )}

              {/* Far-Right Tilted Card (5-card view on lg+) */}
              {total > 4 && (
                <button
                  type="button"
                  onClick={() => setActiveIndex(next2Idx)}
                  aria-label={`View look: ${visibleItems[next2Idx].title}`}
                  className="hidden lg:flex flex-col items-center w-[155px] xl:w-[185px] shrink-0 rotate-6 scale-90 opacity-75 hover:opacity-100 hover:scale-95 transition-all duration-300 cursor-pointer group"
                >
                  <div className="w-full aspect-[3/3.8] rounded-2xl overflow-hidden bg-[#FFF8FA] border border-[#F3E5EA] shadow-[0_12px_28px_rgba(31,18,24,0.08)]">
                    <img
                      src={visibleItems[next2Idx].src}
                      alt={visibleItems[next2Idx].alt}
                      style={{
                        objectPosition: visibleItems[next2Idx].objectPosition || 'center 20%',
                      }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-3 font-display text-[14px] font-semibold text-[#1F1218] leading-snug line-clamp-1">
                    {visibleItems[next2Idx].title}
                  </span>
                  <span className="text-[10px] font-medium text-[#7C6D73] mt-0.5 line-clamp-1">
                    {visibleItems[next2Idx].catLabel}
                  </span>
                </button>
              )}
            </div>

            {/* Centered Prev / Next Arrows + Indicator Dots */}
            {total > 1 && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous look"
                  className="w-10 h-10 rounded-full bg-white border border-[#F3E5EA] text-[#5C4F55] hover:border-[#D81B60] hover:bg-[#FCE4EC] hover:text-[#D81B60] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                >
                  <ArrowLeft size={16} />
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  {visibleItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View ${item.title}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === safeIndex
                          ? 'w-6 bg-[#D81B60]'
                          : 'w-2 bg-[#F3E5EA] hover:bg-[#D81B60]/40'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next look"
                  className="w-10 h-10 rounded-full bg-white border border-[#F3E5EA] text-[#5C4F55] hover:border-[#D81B60] hover:bg-[#FCE4EC] hover:text-[#D81B60] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <LightboxModal
        item={currentItem}
        onClose={() => setLightboxIndex(null)}
        onPrev={
          visibleItems.length > 1
            ? () =>
                setLightboxIndex((prev) =>
                  prev === 0 ? visibleItems.length - 1 : prev - 1
                )
            : undefined
        }
        onNext={
          visibleItems.length > 1
            ? () =>
                setLightboxIndex((prev) =>
                  prev === visibleItems.length - 1 ? 0 : prev + 1
                )
            : undefined
        }
        onBook={handleBookLook}
      />
    </section>
  );
}
