import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import LookWheel from './components/LookWheel';
import WhyChooseUs from './components/WhyChooseUs';
import SpecialOffers from './components/SpecialOffers';
import Gallery from './components/Gallery';
import Academy from './components/Academy';
import Testimonials from './components/Testimonials';
import ContactFooter from './components/ContactFooter';
import { NAV_LINKS } from './data/parlourData';

export default function App() {
  const [activeSection, setActiveSection] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [prefillService, setPrefillService] = useState('');
  const [prefillMessage, setPrefillMessage] = useState(undefined);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);
  const nameInputRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 3200);
  }, []);

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => nameInputRef.current?.focus({ preventScroll: true }), 550);
  }, []);

  const handleEnquireService = useCallback(
    (serviceName) => {
      setPrefillService(serviceName);
      setPrefillMessage('');
      scrollToBooking();
      showToast(`Selected "${serviceName}" in the booking form.`);
    },
    [scrollToBooking, showToast]
  );

  const handleEnquireCourse = useCallback(
    (courseName) => {
      setPrefillService('Makeup Academy Courses');
      setPrefillMessage(
        courseName ? `I would like to enquire about the ${courseName}.` : ''
      );
      scrollToBooking();
      showToast(
        courseName
          ? `Enquiring about ${courseName}.`
          : 'Selected Makeup Academy Courses.'
      );
    },
    [scrollToBooking, showToast]
  );

  // Scroll reveal & AOS directional observer (supports HMR and dynamic mounts)
  useEffect(() => {
    const observeAll = (observer) => {
      document.querySelectorAll('.reveal, [data-aos]').forEach((el) => {
        if (!el.classList.contains('in-view')) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 1.05 && rect.bottom > 0) {
            el.classList.add('in-view');
          } else {
            observer.observe(el);
          }
        }
      });
    };

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal, [data-aos]').forEach((el) => el.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    observeAll(observer);

    const mutationObserver = new MutationObserver(() => observeAll(observer));
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  // Track active nav section on scroll
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
      const pos = window.scrollY + 120;
      let current = 'top';
      sectionIds.forEach((id) => {
        if (id === 'top') return;
        const el = document.getElementById(id);
        if (el && el.offsetTop <= pos) current = id;
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-white text-[#5C4F55]">
      <Navbar activeSection={activeSection} />
      <main className="pt-[76px] overflow-x-clip">
        <Hero />
        <About />
        <Services onEnquireService={handleEnquireService} />
        <LookWheel onEnquireService={handleEnquireService} />
        <WhyChooseUs />
        <SpecialOffers />
        <Gallery onEnquireService={handleEnquireService} />
        <Academy onEnquireCourse={handleEnquireCourse} />
        <Testimonials />
        <ContactFooter
          prefillService={prefillService}
          prefillMessage={prefillMessage}
          nameInputRef={nameInputRef}
          onToast={showToast}
        />
      </main>

      {/* Scroll to Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-5 z-40 w-11 h-11 rounded-full bg-[#D81B60] hover:bg-[#C2185B] text-white border-2 border-white shadow-[0_10px_28px_rgba(216,27,96,0.32)] flex items-center justify-center transition-all duration-300 cursor-pointer hover:-translate-y-0.5 ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp size={18} />
      </button>

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[2000] bg-[#1F1218] text-white px-5 py-3 rounded-full text-[0.86rem] font-medium shadow-[0_12px_32px_rgba(31,18,24,0.28)] transition-all duration-300 pointer-events-none ${
          toastMsg ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {toastMsg}
      </div>
    </div>
  );
}
