import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ item, onClose, onPrev, onNext, onBook }) {
  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white/85 backdrop-blur-md p-4 sm:p-8 animate-modal-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
    >
      <div
        className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden border border-[#F3E5EA] shadow-[0_24px_60px_rgba(216,27,96,0.16)] animate-modal-scale"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 hover:bg-[#D81B60] text-[#1F1218] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
          aria-label="Close preview"
        >
          <X size={19} />
        </button>

        {onPrev && (
          <button
            type="button"
            onClick={onPrev}
            className="flex absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#D81B60] text-[#1F1218] hover:text-white items-center justify-center shadow-md border border-[#F3E5EA] transition-colors cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft size={19} />
          </button>
        )}

        {onNext && (
          <button
            type="button"
            onClick={onNext}
            className="flex absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-[#D81B60] text-[#1F1218] hover:text-white items-center justify-center shadow-md border border-[#F3E5EA] transition-colors cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight size={19} />
          </button>
        )}

        <div className="bg-[#FFF8FA] max-h-[70vh] flex items-center justify-center overflow-hidden">
          <img
            src={item.src}
            alt={item.alt || item.title}
            className="max-h-[70vh] w-full object-contain"
          />
        </div>

        <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 bg-white">
          <div>
            <p className="font-display text-xl font-semibold text-[#1F1218]">
              {item.title}
            </p>
            <p className="text-[12px] font-semibold text-[#D81B60] mt-0.5">
              {item.catLabel || item.category}
            </p>
          </div>
          {onBook && (
            <button
              type="button"
              onClick={() => onBook(item.bookService || 'Bridal Makeup')}
              className="px-5 py-2 rounded-full bg-[#FCE4EC] hover:bg-[#D81B60] text-[#D81B60] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Book This Look
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
