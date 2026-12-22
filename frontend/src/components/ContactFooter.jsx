import { useEffect, useState } from 'react';
import { CheckCircle2, Instagram, MapPin, Navigation, Phone, X } from 'lucide-react';
import { BOOKING_SERVICES, WHATSAPP_NUMBER } from '../data/parlourData';
import Button from './Button';
import BrandLogo from './BrandLogo';

export default function ContactFooter({
  prefillService,
  prefillMessage,
  nameInputRef,
  onToast,
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (prefillService) {
      setForm((prev) => ({
        ...prev,
        service: prefillService,
        message: prefillMessage !== undefined ? prefillMessage : prev.message,
      }));
    }
  }, [prefillService, prefillMessage]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const parts = [
      'Hi Udhayam Beauty Parlour,',
      `My name is ${form.name.trim()} (${form.phone.trim()}).`,
      `I would like to enquire about: ${form.service}.`,
    ];
    if (form.date) parts.push(`Preferred date: ${form.date}.`);
    if (form.message.trim()) parts.push(`Note: ${form.message.trim()}`);

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      parts.join(' ')
    )}`;
    setSubmitted({
      name: form.name.trim(),
      service: form.service,
      date: form.date,
      waUrl,
    });
    onToast?.('Appointment request prepared!');
  };

  return (
    <>
      <section id="contact" className="w-full bg-white py-14 sm:py-20 lg:py-24 border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Contact Info */}
            <div className="lg:col-span-6 space-y-5" data-aos="fade-right">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D81B60]">
                Contact Us
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold text-[#1F1218] leading-tight">
                Let&apos;s Make You Look Beautiful
              </h2>
              <p className="text-[14.5px] text-[#7C6D73] leading-relaxed max-w-md">
                Have an upcoming wedding or special occasion? Get in touch with us to discuss your beauty and makeup requirements.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FFF8FA] border border-[#F3E5EA]">
                  <span className="w-11 h-11 rounded-full bg-[#FCE4EC] text-[#D81B60] flex items-center justify-center shrink-0">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#7C6D73] mb-0.5">
                      Phone
                    </p>
                    <p className="text-[15px] font-semibold text-[#1F1218]">
                      <a href="tel:+919578184064" className="hover:text-[#D81B60] transition-colors">
                        95781 84064
                      </a>{' '}
                      /{' '}
                      <a href="tel:+917449191422" className="hover:text-[#D81B60] transition-colors">
                        74491 91422
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FFF8FA] border border-[#F3E5EA]">
                  <span className="w-11 h-11 rounded-full bg-[#FCE4EC] text-[#D81B60] flex items-center justify-center shrink-0">
                    <Instagram size={18} />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#7C6D73] mb-0.5">
                      Instagram
                    </p>
                    <p className="text-[15px] font-semibold text-[#1F1218]">
                      <a
                        href="https://instagram.com/suganyavadivel196"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#D81B60] transition-colors"
                      >
                        @suganyavadivel196
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#FFF8FA] border border-[#F3E5EA]">
                  <span className="w-11 h-11 rounded-full bg-[#FCE4EC] text-[#D81B60] flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#7C6D73] mb-0.5">
                      Location
                    </p>
                    <p className="text-[14.5px] text-[#7C6D73] italic">
                      Add confirmed business address.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 sm:gap-3 pt-2">
                <Button href="tel:+919578184064" variant="primary" size="md">
                  <Phone size={15} />
                  <span>Call Now</span>
                </Button>
                <Button
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Hi Udhayam Beauty Parlour, I would like to book an appointment.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlineRose"
                  size="md"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.03 2C6.51 2 2.02 6.49 2.02 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22C17.54 22 22 17.51 22 12S17.54 2 12.03 2zm5.82 14.12c-.25.7-1.44 1.34-1.99 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.12.08.7-.17 1.4z" />
                  </svg>
                  <span>WhatsApp Us</span>
                </Button>
                <Button
                  variant="blush"
                  size="md"
                  onClick={() =>
                    onToast?.(
                      'Please update the confirmed business address to enable Google Maps directions.'
                    )
                  }
                >
                  <Navigation size={15} />
                  <span>Get Directions</span>
                </Button>
              </div>
            </div>

            {/* Right: Crisp White Elevated Booking Card */}
            <div
              data-aos="fade-left"
              data-aos-delay="100"
              className="lg:col-span-6 relative rounded-3xl bg-white border border-[#F3E5EA] shadow-[0_18px_48px_rgba(31,18,24,0.07)] overflow-hidden"
            >
              <div className="p-6 sm:p-8 lg:p-9">
                <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#D81B60] mb-1">
                  Quick Booking
                </span>
                <h3 className="font-display text-2xl sm:text-[1.85rem] font-semibold text-[#1F1218] mb-1.5">
                  Book Your Appointment
                </h3>
                <p className="text-[13.5px] text-[#7C6D73] mb-6">
                  Quick enquiry for bridal makeup, beauty services, combos, or academy courses.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="clientName"
                        className="block text-[12px] font-semibold text-[#1F1218] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="clientName"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Anitha"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3E5EA] bg-[#FFF8FA] focus:bg-white focus:border-[#D81B60] text-[#1F1218] placeholder-[#9D8E94] text-sm outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="clientPhone"
                        className="block text-[12px] font-semibold text-[#1F1218] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="clientPhone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit mobile"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3E5EA] bg-[#FFF8FA] focus:bg-white focus:border-[#D81B60] text-[#1F1218] placeholder-[#9D8E94] text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="serviceSelect"
                        className="block text-[12px] font-semibold text-[#1F1218] mb-1.5"
                      >
                        Service
                      </label>
                      <select
                        id="serviceSelect"
                        required
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3E5EA] bg-[#FFF8FA] focus:bg-white focus:border-[#D81B60] text-[#1F1218] text-sm outline-none transition-colors"
                      >
                        <option value="">Select a service</option>
                        {BOOKING_SERVICES.map((svc) => (
                          <option key={svc} value={svc}>
                            {svc}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="prefDate"
                        className="block text-[12px] font-semibold text-[#1F1218] mb-1.5"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="prefDate"
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3E5EA] bg-[#FFF8FA] focus:bg-white focus:border-[#D81B60] text-[#1F1218] text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="clientMessage"
                      className="block text-[12px] font-semibold text-[#1F1218] mb-1.5"
                    >
                      Message (Optional)
                    </label>
                    <textarea
                      id="clientMessage"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your occasion or preferred time..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#F3E5EA] bg-[#FFF8FA] focus:bg-white focus:border-[#D81B60] text-[#1F1218] placeholder-[#9D8E94] text-sm outline-none transition-colors resize-y min-h-[78px]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-1 w-full rounded-full bg-[#D81B60] hover:bg-[#C2185B] text-white text-[14.5px] font-semibold py-3.5 shadow-[0_10px_24px_rgba(216,27,96,0.24)] hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    Send Appointment Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Confirmation Modal Popup */}
      {submitted && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/85 backdrop-blur-md p-4 animate-modal-fade"
          onClick={() => setSubmitted(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <div
            className="relative w-full max-w-md bg-white rounded-3xl border border-[#F3E5EA] shadow-[0_24px_60px_rgba(216,27,96,0.18)] p-7 sm:p-8 text-center animate-modal-scale"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSubmitted(null)}
              aria-label="Close popup"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FFF8FA] hover:bg-[#FCE4EC] text-[#5C4F55] hover:text-[#D81B60] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <span className="w-14 h-14 rounded-full bg-[#FCE4EC] text-[#D81B60] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={28} />
            </span>

            <h3
              id="enquiry-modal-title"
              className="font-display text-2xl font-semibold text-[#1F1218] mb-2"
            >
              Enquiry Sent!
            </h3>

            <p className="text-[14px] text-[#5C4F55] leading-relaxed mb-6">
              Hi <strong className="text-[#1F1218]">{submitted.name}</strong>, your request for{' '}
              <strong className="text-[#D81B60]">{submitted.service}</strong>
              {submitted.date ? ` on ${submitted.date}` : ''} has been sent. We will get back to you shortly!
            </p>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#D81B60] hover:bg-[#C2185B] text-white text-sm font-semibold px-8 py-3 shadow-[0_8px_22px_rgba(216,27,96,0.25)] transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Deep Charcoal 4-Column Editorial Footer */}
      <footer className="bg-[#1A181A] border-t border-[#2E2A2D] text-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Col 1: Brand Logo (no white box) & Tagline */}
            <div className="lg:col-span-4 space-y-4">
              <a
                href="#top"
                className="group inline-flex items-center"
                aria-label="Udhayam Beauty Parlour"
              >
                <BrandLogo variant="footer" />
              </a>
              <p className="text-[13.5px] text-white/70 leading-relaxed max-w-xs">
                Enhancing your natural beauty with professional makeup &amp; beauty care by Suganya.
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                Quick Links
              </h4>
              <ul className="space-y-2 text-[13.5px]">
                {[
                  { label: 'Home', href: '#top' },
                  { label: 'About', href: '#about' },
                  { label: 'Services', href: '#services' },
                  { label: 'Offers', href: '#offers' },
                  { label: 'Gallery', href: '#gallery' },
                  { label: 'Academy', href: '#academy' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/75 hover:text-[#FF8BB4] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Our Services */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                Our Services
              </h4>
              <ul className="space-y-2 text-[13.5px]">
                {[
                  'Bridal Makeup',
                  'Reception Makeup',
                  'Party Makeup',
                  'HD Makeup',
                  'Mehndi & Henna',
                  'Saree Draping',
                ].map((svc) => (
                  <li key={svc}>
                    <a
                      href="#services"
                      className="text-white/75 hover:text-[#FF8BB4] transition-colors"
                    >
                      {svc}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Get in Touch */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white">
                Get in Touch
              </h4>
              <ul className="space-y-3 text-[13.5px]">
                <li className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-[#FF8BB4] shrink-0 mt-0.5" />
                  <span className="text-white/65 italic">
                    Add confirmed business address.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone size={16} className="text-[#FF8BB4] shrink-0 mt-0.5" />
                  <span>
                    <a href="tel:+919578184064" className="text-white/85 hover:text-[#FF8BB4] transition-colors">
                      +91 95781 84064
                    </a>
                    {' / '}
                    <a href="tel:+917449191422" className="text-white/85 hover:text-[#FF8BB4] transition-colors">
                      74491 91422
                    </a>
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Instagram size={16} className="text-[#FF8BB4] shrink-0" />
                  <a
                    href="https://instagram.com/suganyavadivel196"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 hover:text-[#FF8BB4] transition-colors"
                  >
                    @suganyavadivel196
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Primary Rose-Magenta Bottom Copyright Strip */}
        <div className="bg-[#D81B60] text-white py-3.5 text-center text-xs sm:text-[13px]">
          <p className="px-4 font-medium">
            © {new Date().getFullYear()} Udhayam Beauty Parlour. Led by Suganya. All Rights Reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
