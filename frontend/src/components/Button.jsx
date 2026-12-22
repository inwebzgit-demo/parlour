const VARIANT_CLASSES = {
  primary:
    'bg-[#D81B60] text-white hover:bg-[#C2185B] shadow-[0_8px_20px_rgba(216,27,96,0.26)] hover:shadow-[0_12px_26px_rgba(216,27,96,0.34)]',
  outlineWhite:
    'bg-white/10 text-white border-[1.5px] border-white/80 hover:bg-white hover:text-[#D81B60] backdrop-blur-xs',
  blush:
    'bg-[#FCE4EC] text-[#D81B60] hover:bg-[#D81B60] hover:text-white',
  outlineRose:
    'bg-white text-[#D81B60] border border-[#D81B60]/35 hover:bg-[#FCE4EC]/60 hover:border-[#D81B60]',
  white:
    'bg-white text-[#D81B60] hover:bg-[#FFF0F5] shadow-[0_8px_22px_rgba(31,18,24,0.16)]',
};

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const sizeClasses =
    size === 'sm'
      ? 'px-5 py-2 text-xs tracking-wide'
      : size === 'lg'
        ? 'px-8 py-3.5 text-sm tracking-wide'
        : 'px-6 py-2.5 text-[13.5px] tracking-wide';

  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap ${VARIANT_CLASSES[variant]} ${sizeClasses} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}
