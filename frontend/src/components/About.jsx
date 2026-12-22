import { Flower2 } from 'lucide-react';
import Button from './Button';

const HIGHLIGHTS = [
  { title: 'Bridal & HD', sub: 'Signature Wedding Looks' },
  { title: 'Skin & Hair', sub: 'Complete Care Menu' },
  { title: 'Personalised', sub: 'Warm Friendly Service' },
];

export default function About() {
  return (
    <section id="about" className="w-full bg-white py-14 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Arch-Framed Studio Photo */}
          <div className="lg:col-span-5 relative pb-3 pr-3 sm:pb-5 sm:pr-5" data-aos="fade-right">
            <div
              aria-hidden="true"
              className="absolute inset-0 top-4 left-4 rounded-t-full rounded-b-2xl bg-[#FFF0F5] border border-[#F3E5EA]"
            />
            <div className="relative aspect-[4/4.8] overflow-hidden rounded-t-full rounded-b-2xl shadow-[0_12px_36px_rgba(31,18,24,0.08)] bg-[#FFF8FA] border-4 border-white">
              <img
                src="/assets/about-bride-mirror.jpg"
                alt="Happy South Indian bride admiring her bridal makeup and floral braid in an antique mirror at Udhayam Beauty Parlour"
                loading="lazy"
                className="h-full w-full object-cover object-[center_22%] transition-transform duration-500 hover:scale-[1.03]"
              />
              <div className="absolute left-4 bottom-4 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-xl shadow-md flex items-center gap-2.5 border border-[#F3E5EA]">
                <span className="w-9 h-9 rounded-full bg-[#FCE4EC] text-[#D81B60] flex items-center justify-center shrink-0">
                  <Flower2 size={17} />
                </span>
                <div>
                  <strong className="block text-[13px] text-[#1F1218] leading-tight">
                    Led by Suganya
                  </strong>
                  <span className="block text-[11px] text-[#7C6D73]">
                    Bridal &amp; Beauty Artist
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left" data-aos="fade-left" data-aos-delay="100">
            <span className="inline-block text-[11px] font-bold tracking-[0.18em] uppercase text-[#D81B60]">
              About Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#1F1218] leading-[1.2]">
              Welcome to Udhayam Beauty Parlour
            </h2>
            <p className="text-[15px] sm:text-base text-[#5C4F55] leading-[1.8] max-w-2xl">
              Udhayam Beauty Parlour, led by Suganya, offers professional makeup and beauty care services for every occasion. From bridal transformations to everyday beauty treatments, we focus on bringing out your natural beauty with personalised care.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 pb-2">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#FFF8FA] border border-[#F3E5EA] rounded-2xl p-4 text-center"
                >
                  <strong className="block font-display text-lg text-[#D81B60] mb-0.5">
                    {item.title}
                  </strong>
                  <span className="text-xs text-[#7C6D73] font-medium">
                    {item.sub}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-center lg:justify-start">
              <Button href="#services" variant="primary" size="md" className="w-full sm:w-auto">
                View Beauty Services
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
