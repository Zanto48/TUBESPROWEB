export default function DashboardCard({ children, className = '', entranceIndex, label, onOpen }) {
  function handleClick(event) {
    if (!onOpen || event.target.closest('button, a, input, select, textarea')) return
    onOpen()
  }

  function handleKeyDown(event) {
    if (!onOpen || event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onOpen()
    }
  }

  const hasEntrance = typeof entranceIndex === 'number' && Number.isFinite(entranceIndex)
  const entranceClass = hasEntrance ? 'anim-fade-up' : ''
  const style = hasEntrance ? { animationDelay: `${entranceIndex * 70}ms` } : undefined

  return (
    <section
      aria-label={label}
      className={`card-bubble min-w-0 ${entranceClass} ${className}`.replace(/\s+/g, ' ').trim()}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="group"
      style={style}
      tabIndex={onOpen ? 0 : undefined}
    >
      {children}
    </section>
  )
}
