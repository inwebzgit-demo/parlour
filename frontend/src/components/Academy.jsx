import { ArrowRight } from 'lucide-react';
import { ACADEMY_COURSES } from '../data/parlourData';
import Button from './Button';

export default function Academy({ onEnquireCourse }) {
  return (
    <section id="academy" className="w-full bg-[#FFF8FA] py-14 sm:py-20 lg:py-24 border-y border-[#F3E5EA]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-white rounded-3xl border border-[#F3E5EA] shadow-[0_10px_36px_rgba(31,18,24,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Photo */}
          <div
            data-aos="fade-right"
            className="lg:col-span-5 relative min-h-[300px] lg:min-h-[420px] bg-[#FFF0F5]"
          >
            <img
              src="/assets/academy-makeup.jpg"
              alt="Professional makeup brushes, palettes, and academy training setup"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute top-5 left-5 rounded-full bg-white/95 text-[#D81B60] text-[11px] font-bold uppercase tracking-[0.14em] px-4 py-1.5 shadow-sm">
              Makeup Academy
            </span>
          </div>

          {/* Right Split Card Content (with Dark/Magenta Arrow Pill Buttons!) */}
          <div
            data-aos="fade-left"
            data-aos-delay="100"
            className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center"
          >
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D81B60] mb-2">
              Professional Training
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1F1218] leading-tight mb-3">
              Learn the Art of Professional Makeup
            </h2>
            <p className="text-[14.5px] text-[#7C6D73] mb-6 leading-relaxed">
              Build your skills and explore your passion for makeup with professional makeup training.
            </p>

            <div className="space-y-3 mb-7">
              {ACADEMY_COURSES.map((course, idx) => (
                <button
                  key={course.title}
                  type="button"
                  onClick={() => onEnquireCourse(course.title)}
                  className="group w-full text-left flex items-center justify-between gap-3 sm:gap-4 px-4 py-3.5 sm:px-5 sm:py-4 rounded-2xl bg-[#FFF8FA] hover:bg-[#FCE4EC]/55 border border-[#F3E5EA] hover:border-[#D81B60]/30 transition-all cursor-pointer"
                >
                  <div>
                    <strong className="block text-[15px] font-semibold text-[#1F1218]">
                      {course.title}
                    </strong>
                    <span className="block text-[12.5px] text-[#7C6D73] mt-0.5">
                      {course.subtitle}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-white transition-all ${
                      idx === 1
                        ? 'bg-[#D81B60] group-hover:bg-[#C2185B]'
                        : 'bg-[#1F1218] group-hover:bg-[#D81B60]'
                    }`}
                  >
                    <span>Join</span>
                    <ArrowRight size={13} />
                  </span>
                </button>
              ))}
            </div>

            <div className="flex justify-center lg:justify-start">
              <Button variant="primary" size="md" onClick={() => onEnquireCourse(null)} className="w-full sm:w-auto">
                Enquire About Courses
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
