const tones = {
  neutral: {
    row: 'bg-slate-50/70 hover:bg-slate-100/70 border-slate-100',
    icon: 'bg-slate-200 text-[#2C3E50]',
    value: 'text-[#2C3E50]',
    badge: 'bg-slate-100 text-[#2C3E50]',
    dot: 'bg-[#2C3E50]',
  },
  alert: {
    row: 'bg-[#FDEAEA]/60 hover:bg-[#FDEAEA]/80 border-[#E74C3C]/20',
    icon: 'bg-[#FDEAEA] text-[#C0392B]',
    value: 'text-[#C0392B]',
    badge: 'bg-[#FDEAEA] text-[#C0392B]',
    dot: 'bg-[#E74C3C]',
  },
}

function StatusBadge({ children, tone = 'neutral' }) {
  const colors = tones[tone] ?? tones.neutral
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${colors.badge}`}>
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} />
      {children}
    </span>
  )
}

export default function ActivityRow({
  icon,
  title,
  meta,
  status,
  statusTone = 'neutral',
  value,
  valueTone = 'neutral',
  rowTone = 'neutral',
}) {
  const row = tones[rowTone] ?? tones.neutral
  const valueColors = tones[valueTone] ?? tones.neutral

  return (
    <li className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 rounded-2xl border p-3.5 transition ${row.row}`}>
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span
          aria-hidden="true"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sm font-bold ${row.icon}`}
        >
          {icon}
        </span>
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-[#2C3E50]">{title}</h4>
          <p className="text-xs font-medium text-slate-500">{meta}</p>
        </div>
      </div>
      <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-4 w-full sm:w-auto shrink-0">
        {status && <StatusBadge tone={statusTone}>{status}</StatusBadge>}
        {value && (
          <span className={`sm:w-24 text-right text-xs font-extrabold md:text-sm ${valueColors.value}`}>
            {value}
          </span>
        )}
      </div>
    </li>
  )
}
