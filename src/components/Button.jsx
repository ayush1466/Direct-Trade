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
    'relative inline-flex items-center justify-center gap-2 font-syne font-semibold rounded-xl cursor-pointer select-none transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fffdf9]'

  const variants = {
    primary: `
      ${base} px-6 py-3 text-[0.95rem]
      bg-gradient-to-br from-blue via-[#4c7bb3] to-navy
      text-white shadow-[0_15px_45px_rgba(37,99,235,0.2)]
      hover:translate-y-[-1px] hover:shadow-[0_18px_55px_rgba(17,45,78,0.24)]
      active:translate-y-0
      focus-visible:ring-blue/60
      before:absolute before:inset-0 before:bg-white/10 before:opacity-0 before:rounded-xl before:transition-opacity hover:before:opacity-100
    `,
    secondary: `
      ${base} px-6 py-3 text-[0.95rem]
      bg-mist/60 text-navy border border-[#c6d1e2]
      hover:border-blue/40 hover:bg-[#eef3f9]
      focus-visible:ring-blue/25
    `,
    ghost: `
      ${base} px-4 py-2.5 text-sm
      text-blue border border-blue/20 bg-paper/85
      hover:bg-mist/70 hover:border-blue/40
      focus-visible:ring-blue/40
    `,
  }

  const props = {
    className: `${variants[variant]} ${className}`,
    onClick,
    disabled,
    ...(Tag === 'button' ? { type } : {}),
    ...(href ? { href } : {}),
  }

  return <Tag {...props}>{children}</Tag>
}
