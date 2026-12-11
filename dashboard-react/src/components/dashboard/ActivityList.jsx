import ActivityRow from './ActivityRow.jsx'

export default function ActivityList({ items = [], ariaLabel, className = '' }) {
  if (!items.length) {
    return (
      <p className={`rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-center text-xs font-medium text-slate-500 ${className}`.trim()}>
        Belum ada aktivitas untuk ditampilkan.
      </p>
    )
  }

  return (
    <ul aria-label={ariaLabel} className={`space-y-3 ${className}`.trim()}>
      {items.map((item, index) => (
        <ActivityRow key={item.id ?? `${item.title}-${index}`} {...item} />
      ))}
    </ul>
  )
}
