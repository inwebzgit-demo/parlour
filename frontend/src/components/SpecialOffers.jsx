import { ArrowRight, Tag } from 'lucide-react';
import { COMBO_OFFERS, WHATSAPP_NUMBER } from '../data/parlourData';

export default function SpecialOffers() {
  const offerWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi Udhayam Beauty Parlour, please share details about your Exclusive Beauty Combos.'
  )}`;

  return (
    <section id="offers" className="w-full bg-white py-6 sm:py-8">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 lg:h-[340px] border-y border-[#F3E5EA] overflow-hidden">
        {/* Left 50%: Compact Full-Bleed Editorial Beauty Photo */}
        <div
          data-aos="fade-right"
          className="relative h-[220px] sm:h-[260px] lg:h-full overflow-hidden bg-[#FFF8FA]"
        >
          <img
            src="/assets/combo-makeup-session.jpg"
            alt="Makeup artist applying bridal eye makeup at Udhayam Beauty Parlour"
            loading="lazy"
            className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Right 50%: Soft Blush Canvas with Compact Editorial Typography & Combos */}
        <div
          data-aos="fade-left"
          data-aos-delay="100"
          className="bg-[#FFF5F8] flex items-center px-5 py-7 sm:px-10 sm:py-8 lg:px-12"
        >
          <div className="max-w-lg space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#D81B60]">
              <Tag size={11} />
              Special Offers
            </span>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-semibold text-[#1F1218] leading-tight">
              Exclusive Beauty Combos
            </h2>

            <p className="text-[13.5px] sm:text-[14px] text-[#5C4F55] leading-relaxed">
              Discover our beauty combo packages designed to give you the best beauty care experience.
            </p>

            {/* Clean Compact Combo Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-0.5">
              {COMBO_OFFERS.map((combo) => (
                <div
                  key={combo.id}
                  className="bg-white border border-[#F3E5EA] rounded-xl px-3.5 py-2.5 shadow-2xs"
                >
                  <strong className="block font-display text-[15.5px] font-semibold text-[#1F1218]">
                    {combo.title}
                  </strong>
                  <span className="block text-[11.5px] text-[#7C6D73] leading-snug line-clamp-2">
                    {combo.description}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <a
                href={offerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D81B60] hover:bg-[#C2185B] text-white text-[13px] font-semibold px-5 py-2.5 shadow-[0_8px_22px_rgba(216,27,96,0.22)] hover:-translate-y-0.5 transition-all"
              >
                <span>Enquire for Offers</span>
                <ArrowRight size={14} />
              </a>
              <p className="text-[11.5px] text-[#7C6D73] italic">
                Contact us for current offers and package details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
