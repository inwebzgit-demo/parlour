import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './Button';
import BrandLogo from './BrandLogo';
import { NAV_LINKS } from '../data/parlourData';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full h-[76px] bg-white/95 backdrop-blur-md border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#F3E5EA] shadow-[0_6px_22px_rgba(31,18,24,0.06)]'
            : 'border-neutral-100'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-3">
          {/* Brand: Horizontal Circular U+Heart Monogram + Wordmark */}
          <a href="#top" className="group inline-flex items-center shrink-0" aria-label="Udhayam Beauty Parlour">
            <BrandLogo />
          </a>

          {/* Center Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1.5 text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#D81B60] font-semibold after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:rounded after:bg-[#D81B60]'
                      : 'text-[#5C4F55] hover:text-[#D81B60]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="flex items-center gap-3">
            <Button href="#contact" variant="primary" size="sm" className="hidden md:inline-flex">
              Book Now
            </Button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-10 h-10 rounded-full bg-[#FFF8FA] border border-[#F3E5EA] flex items-center justify-center text-[#1F1218] cursor-pointer"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-250 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          className="absolute inset-0 bg-[#1F1218]/45 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 h-full w-76 max-w-[85vw] bg-white p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          aria-label="Mobile menu"
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#F3E5EA]">
              <BrandLogo />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-full bg-[#FCE4EC] text-[#D81B60] flex items-center justify-center cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="mt-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    className={`px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#FCE4EC] text-[#D81B60] font-semibold'
                        : 'text-[#1F1218] hover:bg-[#FFF8FA] hover:text-[#D81B60]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </div>
          <div className="pt-5 border-t border-[#F3E5EA] space-y-2.5">
            <Button
              href="#contact"
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => setDrawerOpen(false)}
            >
              Book Your Appointment
            </Button>
            <Button
              href="tel:+919578184064"
              variant="outlineRose"
              size="md"
              className="w-full"
              onClick={() => setDrawerOpen(false)}
            >
              Call 95781 84064
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
}
