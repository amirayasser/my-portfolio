interface SectionHeaderProps {
  number: string
  title: string
  subtitle?: string
}

export default function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2.5">
        <span className="text-[11px] font-mono font-medium tracking-wider text-sky-400/90 bg-sky-500/10 px-2 py-0.5 rounded-full border border-sky-500/20">
          {number}
        </span>
        <span className="h-px w-6 bg-white/[0.1]" />
        <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
          Section
        </span>
      </div>
      <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
