import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/parlourData';
import SectionHeader from './SectionHeader';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[activeIndex];

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section id="testimonials" className="w-full bg-white py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="Testimonials"
          title="What Our Customers Say"
          subtitle="Your happiness and satisfaction inspire us to make every beauty experience special."
        />

        <div
          data-aos="fade-up"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative flex items-center justify-center gap-4 lg:gap-7"
        >
          {/* Left Arrow Button (Desktop) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden md:flex w-11 h-11 rounded-full bg-white border border-[#F3E5EA] text-[#5C4F55] hover:border-[#D81B60] hover:bg-[#FCE4EC] hover:text-[#D81B60] items-center justify-center shrink-0 transition-colors shadow-xs cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Editorial Split Testimonial Card */}
          <div className="w-full max-w-5xl bg-white border border-[#F3E5EA] rounded-3xl shadow-[0_12px_36px_rgba(31,18,24,0.05)] p-5 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
              {/* Left: Client Portrait */}
              <div className="md:col-span-5 flex justify-center" data-aos="fade-right">
                <div className="w-full max-w-[210px] sm:max-w-[260px] md:max-w-[300px] aspect-[4/4.3] md:aspect-[3/3.6] rounded-2xl overflow-hidden bg-[#FFF8FA] border border-[#F3E5EA] shadow-[0_12px_30px_rgba(31,18,24,0.08)]">
                  <img
                    key={current.id}
                    src={current.image}
                    alt={`${current.name} — ${current.role}`}
                    className="h-full w-full object-cover object-[center_20%] transition-opacity duration-500"
                  />
                </div>
              </div>

              {/* Right: Clean Quote, Stars & Client Info */}
              <div className="md:col-span-7 space-y-3.5 sm:space-y-4 text-center md:text-left" data-aos="fade-left" data-aos-delay="100">
                <div
                  className="flex items-center justify-center md:justify-start gap-1 text-[#E9A923]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} className="fill-current" />
                  ))}
                </div>

                <p className="text-[14.5px] sm:text-[16.5px] text-[#5C4F55] leading-[1.75] sm:leading-[1.85] max-w-xl mx-auto md:mx-0">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="pt-3 border-t border-[#F3E5EA] flex items-center justify-center md:justify-start gap-3">
                  <span
                    className="w-10 h-10 rounded-full bg-[#FCE4EC] text-[#D81B60] font-display font-bold text-lg flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {current.initial}
                  </span>
                  <div className="text-left">
                    <strong className="block text-[15px] font-bold text-[#1F1218]">
                      {current.name}
                    </strong>
                    <span className="inline-block text-xs font-medium text-[#D81B60]">
                      {current.role}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Arrow Button (Desktop) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden md:flex w-11 h-11 rounded-full bg-white border border-[#F3E5EA] text-[#5C4F55] hover:border-[#D81B60] hover:bg-[#FCE4EC] hover:text-[#D81B60] items-center justify-center shrink-0 transition-colors shadow-xs cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Indicator Dots + Mobile Arrow Controls */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="md:hidden w-9 h-9 rounded-full bg-white border border-[#F3E5EA] text-[#5C4F55] hover:border-[#D81B60] hover:text-[#D81B60] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View testimonial from ${item.name}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-[#D81B60]'
                      : 'w-2 bg-[#F3E5EA] hover:bg-[#D81B60]/40'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="md:hidden w-9 h-9 rounded-full bg-white border border-[#F3E5EA] text-[#5C4F55] hover:border-[#D81B60] hover:text-[#D81B60] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
