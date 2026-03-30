/**
 * SectionHeader — consistent tag + title + subtitle pattern.
 * Now with subtle accent line and tighter typography rhythm.
 */
export function SectionHeader({ tag, title, subtitle, center = false, className = '' }) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      {tag && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-white/70 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-blue" />
          {tag}
        </div>
      )}

      <div className={`flex ${center ? 'justify-center' : ''} items-center gap-3 mb-4`}>
        <span className="h-[1px] w-10 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        <h2 className="font-syne font-extrabold text-4xl md:text-5xl tracking-tight leading-[1.05] text-white">
          {title}
        </h2>
        <span className="h-[1px] w-10 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      </div>

      {subtitle && (
        <p
          className={`text-white/55 text-[1.05rem] leading-relaxed ${
            center ? 'mx-auto' : ''
          } max-w-[620px]`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
