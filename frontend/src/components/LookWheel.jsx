import { useState } from 'react';
import { ArrowRight, Flower2, RotateCw } from 'lucide-react';
import SectionHeader from './SectionHeader';

const SIGNATURE_LOOKS = [
  {
    id: 'facial',
    label: 'Facial',
    title: 'Signature Glow Facial',
    scriptTag: 'Fresh & Luminous',
    finish: 'Deep Cleansing • Hydration & Skin Brightening',
    description:
      'Relaxing facial treatments tailored to your skin type to refresh, hydrate, and bring out a natural healthy glow.',
    image: '/assets/service-facial-treatments.jpg',
    serviceName: 'Facial',
    swatch: '#D81B60',
  },
  {
    id: 'hair-care',
    label: 'Hair Care',
    title: 'Haircuts, Colour & Styling',
    scriptTag: 'Silky & Voluminous',
    finish: 'Haircuts • Hair Colouring • Hairstyling • Oil Massage',
    description:
      'Complete hair care including precision haircuts, rich colouring, nourishing oil massage, and occasion hairstyling.',
    image: '/assets/service-hairstyle.jpg',
    serviceName: 'Hair Care',
    swatch: '#B9144E',
  },
  {
    id: 'waxing',
    label: 'Waxing',
    title: 'Gentle Hand & Leg Waxing',
    scriptTag: 'Smooth & Hygienic',
    finish: 'Hygienic Care • Silky Smooth Finish',
    description:
      'Professional hand waxing and leg waxing services using gentle, skin-friendly formulations for lasting smoothness.',
    image: '/assets/service-waxing.jpg',
    serviceName: 'Waxing',
    swatch: '#EC407A',
  },
  {
    id: 'dtan-bleach',
    label: 'D-Tan & Bleach',
    title: 'D-Tan & Radiance Bleach',
    scriptTag: 'Even, Bright Tone',
    finish: 'Tan Removal • Gentle Skin Brightening',
    description:
      'Targeted D-Tan and mild bleach treatments to restore an even, refreshed complexion before special occasions.',
    image: '/assets/about-studio.jpg',
    serviceName: 'Beauty Treatments',
    swatch: '#E91E63',
  },
  {
    id: 'henna-brows',
    label: 'Brows & Henna',
    title: 'Eyebrow Shaping & Henna',
    scriptTag: 'Defined & Traditional',
    finish: 'Eyebrow Shaping • Bridal & Festive Henna',
    description:
      'Clean, balanced eyebrow shaping paired with intricate traditional henna designs for weddings and celebrations.',
    image: '/assets/service-saree-henna.jpg',
    serviceName: 'Beauty Treatments',
    swatch: '#AD1457',
  },
  {
    id: 'saree-draping',
    label: 'Saree Draping',
    title: 'Bridal & Event Saree Draping',
    scriptTag: 'Crisp Pleats & Grace',
    finish: 'Silk Box Folding • Secure Pinning',
    description:
      'Professional saree draping for weddings and special events so every pleat stays neat and effortless all day.',
    image: '/assets/service-saree-draping.jpg',
    serviceName: 'Saree Draping',
    swatch: '#C2185B',
  },
];

export default function LookWheel({ onEnquireService }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SIGNATURE_LOOKS[activeIndex];
  const angleStep = 360 / SIGNATURE_LOOKS.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SIGNATURE_LOOKS.length);
  };

  return (
    <section className="w-full bg-[#FFF8FA] py-14 sm:py-20 lg:py-24 border-y border-[#F3E5EA]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="Beauty & Skin Care"
          title="Explore Our Beauty Treatments"
          subtitle="Tap any treatment around the wheel to explore facials, hair care, waxing, D-Tan, henna, and saree draping."
        />

        <div className="bg-white rounded-3xl border border-[#F3E5EA] shadow-[0_12px_40px_rgba(31,18,24,0.06)] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Interactive Circular Look Wheel */}
          <div className="lg:col-span-6 flex flex-col items-center" data-aos="fade-right">
            <div className="relative w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] flex items-center justify-center">
              {/* Outer Decorative Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border border-dashed border-[#D81B60]/30"
              />

              {/* Rotating Indicator Pointer */}
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-transform duration-500 ease-out pointer-events-none"
                style={{ transform: `rotate(${activeIndex * angleStep}deg)` }}
              >
                <span className="absolute top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#D81B60] shadow-[0_0_12px_rgba(216,27,96,0.5)]" />
              </div>

              {/* Center Live Portrait Preview */}
              <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full overflow-hidden border-4 border-white shadow-[0_14px_34px_rgba(216,27,96,0.18)] ring-2 ring-[#FCE4EC] bg-[#FFF8FA]">
                <img
                  key={current.id}
                  src={current.image}
                  alt={current.title}
                  className="h-full w-full object-cover object-[center_20%] transition-all duration-500"
                />
              </div>

              {/* 6 Orbiting Look Nodes */}
              {SIGNATURE_LOOKS.map((look, idx) => {
                const angleDeg = idx * angleStep - 90;
                const angleRad = (angleDeg * Math.PI) / 180;
                const radiusPct = 42;
                const x = 50 + radiusPct * Math.cos(angleRad);
                const y = 50 + radiusPct * Math.sin(angleRad);
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    aria-pressed={isActive}
                    className={`-translate-x-1/2 -translate-y-1/2 absolute px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap shadow-sm border ${
                      isActive
                        ? 'bg-[#D81B60] text-white border-[#D81B60] scale-110 shadow-[0_8px_20px_rgba(216,27,96,0.3)] z-10'
                        : 'bg-white text-[#1F1218] border-[#F3E5EA] hover:border-[#D81B60] hover:text-[#D81B60]'
                    }`}
                  >
                    {look.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FCE4EC] hover:bg-[#D81B60] text-[#D81B60] hover:text-white px-5 py-2 text-xs font-semibold transition-colors cursor-pointer"
            >
              <span className="font-script font-normal">
                <RotateCw size={14} className="inline mr-1.5" />
              </span>
              <span>Next Treatment</span>
            </button>
          </div>

          {/* Right: Selected Look Details */}
          <div className="lg:col-span-6 space-y-4 text-center lg:text-left" data-aos="fade-left" data-aos-delay="100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCE4EC] text-[#D81B60] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em]">
              <Flower2 size={12} />
              {current.label} Care
            </span>

            <div>
              <p className="font-script text-3xl sm:text-4xl text-[#D81B60] leading-none mb-1">
                {current.scriptTag}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F1218]">
                {current.title}
              </h3>
            </div>

            <p className="text-[13.5px] font-semibold text-[#5C4F55] bg-[#FFF8FA] border border-[#F3E5EA] rounded-xl px-4 py-2.5 inline-block">
              {current.finish}
            </p>

            <p className="text-[14.5px] text-[#7C6D73] leading-relaxed max-w-lg mx-auto lg:mx-0">
              {current.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => onEnquireService(current.serviceName)}
                className="inline-flex items-center gap-2 rounded-full bg-[#D81B60] hover:bg-[#C2185B] text-white text-[13.5px] font-semibold px-7 py-3 shadow-[0_8px_22px_rgba(216,27,96,0.25)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Book This Service</span>
                <ArrowRight size={15} />
              </button>
              <a
                href="#gallery"
                className="inline-flex items-center rounded-full border border-[#F3E5EA] hover:border-[#D81B60] text-[#5C4F55] hover:text-[#D81B60] text-[13.5px] font-semibold px-6 py-3 transition-colors"
              >
                View Gallery
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
