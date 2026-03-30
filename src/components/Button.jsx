/**
 * Button — polished, keyboard-friendly CTA component.
 * Variants: 'primary' | 'secondary' | 'ghost'
 */
export function Button({
  children,
  variant = 'primary',
  className = '',
  as: Tag = 'button',
  href,
  onClick,
  disabled,
  type = 'button',
}) {
  const base =
    'relative inline-flex items-center justify-center gap-2 font-syne font-semibold rounded-xl cursor-pointer select-none transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080c14]';

  const variants = {
    primary: `
      ${base} px-6 py-3 text-[0.95rem]
      bg-gradient-to-br from-blue via-[#2563eb] to-[#1d4ed8]
      text-white shadow-[0_15px_45px_rgba(37,99,235,0.25)]
      hover:translate-y-[-1px] hover:shadow-[0_18px_55px_rgba(37,99,235,0.35)]
      active:translate-y-0
      focus-visible:ring-blue/70
      before:absolute before:inset-0 before:bg-white/10 before:opacity-0 before:rounded-xl before:transition-opacity hover:before:opacity-100
    `,
    secondary: `
      ${base} px-6 py-3 text-[0.95rem]
      bg-white/[0.06] text-white/90 border border-white/[0.12]
      hover:border-white/25 hover:bg-white/[0.1]
      focus-visible:ring-white/30
    `,
    ghost: `
      ${base} px-4 py-2.5 text-sm
      text-blue border border-blue/30
      hover:bg-blue/10 hover:border-blue/60
      focus-visible:ring-blue/50
    `,
  };

  const props = {
    className: `${variants[variant]} ${className}`,
    onClick,
    disabled,
    ...(Tag === 'button' ? { type } : {}),
    ...(href ? { href } : {}),
  };

  return <Tag {...props}>{children}</Tag>;
}
