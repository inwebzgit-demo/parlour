import { useEffect, useState } from 'react';
import Button from './Button';

const HERO_SLIDES = [
  {
    src: '/assets/service-reception.jpg',
    alt: 'Radiant South Indian reception makeup look by Udhayam Beauty Parlour',
    position: 'center 18%',
    title: 'Beauty That Makes You',
    accent: 'Shine',
    subtitle: 'Enhancing Your Natural Beauty with Professional Makeup & Beauty Care.',
    tagline: 'Make every occasion special with beautiful transformations by Suganya.',
  },
  {
    src: '/assets/hero-hairstyle.jpg',
    alt: 'Signature pearl-studded bridal hairstyling at Udhayam Beauty Parlour',
    position: 'center 20%',
    title: 'Graceful Bridal',
    accent: 'Hairstyling',
    subtitle: 'From Classic Jasmine Braids to Modern Pearl-Studded Waves.',
    tagline: 'Designed by Suganya to complement your saree, jewellery & face shape.',
  },
];

const MARQUEE_ITEMS = [
  'Bridal Makeup',
  'Reception Glam',
  'HD Camera-Ready Finish',
  'Party Makeup',
  'Mehndi & Henna',
  'Hairstyling',
  'Saree Draping',
  'Exclusive Beauty Combos',
  'Makeup Academy',
];

export default function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[slideIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      if (document.hidden) return;
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section
        className="relative lg:min-h-[clamp(540px,76vh,690px)] flex flex-col lg:flex-row lg:items-center overflow-hidden bg-[#221017]"
        aria-label="Hero"
      >
        {/* Mobile: Clean Top Carousel Portrait; Desktop: Right-aligned full-height Carousel */}
        <div className="relative w-full h-[300px] sm:h-[380px] lg:absolute lg:inset-0 lg:left-[34%] lg:w-[66%] lg:h-full overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              style={{ objectPosition: slide.position }}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out animate-hero-zoom ${
                idx === slideIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}

          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(34,16,23,0) 58%, rgba(34,16,23,0.85) 88%, #221017 100%)',
            }}
          />

          {/* Subtle Carousel Dots */}
          <div className="absolute bottom-4 right-5 z-20 flex items-center gap-1.5">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Show hero slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === slideIndex
                    ? 'w-6 bg-white'
                    : 'w-1.5 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Smooth left-to-right blend on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #221017 0%, #221017 34%, rgba(34,16,23,0.78) 46%, rgba(34,16,23,0.18) 64%, rgba(34,16,23,0) 80%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 pt-2 pb-12 sm:pt-4 sm:pb-14 lg:py-20">
          <div className="max-w-[520px] text-white" data-aos="fade-right">
            <h1 className="font-display text-[2.2rem] sm:text-[3.15rem] lg:text-[3.85rem] font-semibold leading-[1.12] tracking-[-0.01em] mb-4 [text-shadow:0_4px_24px_rgba(15,7,10,0.35)]">
              {currentSlide.title}{' '}
              <span className="italic font-medium text-[#FFD1E1]">
                {currentSlide.accent}
              </span>
            </h1>

            <p className="text-[1rem] sm:text-[1.1rem] font-normal text-white/95 leading-[1.7] mb-2 max-w-[470px]">
              {currentSlide.subtitle}
            </p>

            <p className="text-[0.88rem] sm:text-[0.94rem] text-[#FFE8F0]/85 font-normal tracking-wide mb-8 pl-3.5 border-l-2 border-[#FF80AB]/70">
              {currentSlide.tagline}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-3.5">
              <Button href="#contact" variant="primary" size="lg" className="w-full sm:w-auto">
                Book Your Appointment
              </Button>
              <Button href="#services" variant="outlineWhite" size="lg" className="w-full sm:w-auto">
                Explore Our Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Rose-Magenta Announcement Marquee Strip */}
      <div className="w-full bg-[#D81B60] text-white py-2.5 overflow-hidden border-y border-[#B9144E]">
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-4 px-5 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/70" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
