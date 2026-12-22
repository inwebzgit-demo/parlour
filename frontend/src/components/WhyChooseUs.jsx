import { Award, Crown, Flower2, Heart, LayoutGrid, Smile } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/parlourData';
import SectionHeader from './SectionHeader';

const ICON_MAP = {
  Sparkles: Flower2,
  Heart,
  Crown,
  LayoutGrid,
  Smile,
  Award,
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="w-full bg-[#FFF8FA] py-14 sm:py-20 lg:py-24 border-y border-[#F3E5EA]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Your Beauty, Our Passion"
          subtitle="Every appointment is crafted with patience, hygiene, and a deep understanding of South Indian bridal elegance."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Flower2;
            return (
              <div
                key={item.id}
                data-aos={idx % 2 === 0 ? 'fade-right' : 'fade-left'}
                data-aos-delay={String((idx % 3) * 100)}
                className="group bg-white rounded-2xl border border-[#F3E5EA] shadow-[0_8px_30px_rgba(31,18,24,0.05)] hover:shadow-[0_14px_34px_rgba(216,27,96,0.10)] px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-full bg-[#FCE4EC] text-[#D81B60] flex items-center justify-center mx-auto mb-4 transition-all duration-200 group-hover:bg-[#D81B60] group-hover:text-white">
                  <Icon size={24} strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1F1218] mb-2">
                  {item.title}
                </h3>
                <p className="text-[13.5px] text-[#7C6D73] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
