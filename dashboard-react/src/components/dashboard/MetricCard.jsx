import ProgressBar from './ProgressBar.jsx'

export default function MetricCard({
  eyebrow,
  title,
  metricLabel,
  value,
  summary,
  progress,
  progressLabel = 'Capaian target',
  footerLeft,
  footerRight,
  children,
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2C3E50] via-[#243342] to-[#1A252F] p-6 text-white shadow-lg shadow-[#2C3E50]/25">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-6 h-28 w-28 rounded-full bg-white/10"
      />

      <div className="relative z-10">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-300">
              {eyebrow}
            </p>
            <p className="text-base font-extrabold tracking-tight">{title}</p>
          </div>
          {children && <div className="flex items-center gap-1.5 opacity-90">{children}</div>}
        </div>

        <div className="mb-4">
          <p className="mb-1 text-xs font-medium text-slate-300">{metricLabel}</p>
          <p className="text-2xl font-extrabold tracking-tight">{value}</p>
          {summary && <p className="mt-0.5 text-xs font-medium text-slate-300/90">{summary}</p>}
        </div>

        {progress !== undefined && progress !== null && (
          <ProgressBar
            fillClassName="bg-[#E74C3C]"
            label={progressLabel}
            value={progress}
          />
        )}

        {(footerLeft || footerRight) && (
          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[11px] font-semibold tracking-wider text-slate-300">
            <span>{footerLeft}</span>
            <span>{footerRight}</span>
          </div>
        )}
      </div>
    </div>
  )
}
