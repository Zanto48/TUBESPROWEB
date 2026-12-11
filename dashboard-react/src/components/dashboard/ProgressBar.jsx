function clampProgress(value) {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) return 0
  return Math.min(100, Math.max(0, numericValue))
}

export default function ProgressBar({
  value,
  label,
  className = '',
  fillClassName = 'bg-[#E74C3C]',
}) {
  const percentage = clampProgress(value)

  return (
    <div
      aria-label={label}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={percentage}
      className={`w-full bg-black/25 h-2 rounded-full overflow-hidden mb-4 p-0.5 ${className}`.trim()}
      role="progressbar"
    >
      <div
        className={`progress-fill ${fillClassName} h-full rounded-full`}
        data-target={`${percentage}%`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}
