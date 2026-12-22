export default function BrandLogo({ variant = 'default' }) {
  const isLight = variant === 'light';
  const isFooter = variant === 'footer';
  const pink = isLight ? '#FFFFFF' : '#D81B60';
  const subText = isLight
    ? 'rgba(255,255,255,0.88)'
    : isFooter
      ? 'rgba(255,255,255,0.75)'
      : '#5C4F55';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-3 shrink-0 select-none">
      {/* Exact Outlined Circular Monogram Logo */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        {/* Outer Ring */}
        <circle cx="24" cy="24" r="21" stroke={pink} strokeWidth="2.4" />

        {/* Outer B Contour */}
        <path
          d="M15.5 11.5H26.2C30.8 11.5 33.4 14.3 33.4 18C33.4 20.5 32 22.3 29.8 23.2C32.5 24.1 34.4 26.3 34.4 29.4C34.4 33.6 31.1 36.5 26.2 36.5H15.5V27"
          stroke={pink}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Intertwined Heart Loop from Left Stem */}
        <path
          d="M15.5 11.5V21.5C15.5 25.8 18.8 29.8 23.6 31.8C27.4 30.2 29.3 27.6 29.3 24.7C29.3 22.1 27.3 20.3 24.9 20.3C23.5 20.3 22.4 21 21.8 22C21.2 20.4 19.8 19.3 18 19.3"
          stroke={pink}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Horizontal Brand Name matching shared logo */}
      <span className="flex flex-col leading-none">
        <span
          style={{ color: pink }}
          className="text-[14px] sm:text-[18px] font-medium tracking-[0.22em] sm:tracking-[0.34em] uppercase"
        >
          Udhayam
        </span>
        <span
          style={{ color: subText }}
          className="text-[7.5px] sm:text-[8.5px] font-semibold tracking-[0.22em] sm:tracking-[0.32em] uppercase mt-1 sm:mt-1.5"
        >
          Beauty Parlour
        </span>
      </span>
    </span>
  );
}
