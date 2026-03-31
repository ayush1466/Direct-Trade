export function SectionHeader({ tag, title, subtitle, center = false, className = '' }) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      {tag && (
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-blue-700 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-blue" />
          {tag}
        </div>
      )}

      <div className={`flex ${center ? 'justify-center' : ''} items-center gap-3 mb-4`}>
        <span className="h-[1px] w-10 bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
        <h2 className="font-syne font-extrabold text-4xl md:text-5xl tracking-tight leading-[1.05] text-slate-900">
          {title}
        </h2>
        <span className="h-[1px] w-10 bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
      </div>

      {subtitle && (
        <p
          className={`text-slate-600 text-[1.05rem] leading-relaxed ${
            center ? 'mx-auto' : ''
          } max-w-[620px]`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
