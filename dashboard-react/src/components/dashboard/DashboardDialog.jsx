import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export default function DashboardDialog({
  open,
  title,
  subtitle,
  children,
  onClose,
}) {
  const closeButtonRef = useRef(null)
  const panelRef = useRef(null)
  const [mounted, setMounted] = useState(open)
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    if (open) {
      setMounted(true)
      const frame = window.requestAnimationFrame(() => setEntered(true))
      return () => window.cancelAnimationFrame(frame)
    }

    setEntered(false)
    if (!mounted) return undefined

    const timeout = window.setTimeout(() => setMounted(false), 280)
    return () => window.clearTimeout(timeout)
  }, [open, mounted])

  useEffect(() => {
    if (!open) return undefined

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose?.()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) {
        event.preventDefault()
        panelRef.current.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!Array.from(focusable).includes(document.activeElement)) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
        return
      }
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement) previousFocus.focus()
    }
  }, [open, onClose])

  useEffect(() => {
    if (open && mounted) closeButtonRef.current?.focus()
  }, [open, mounted])

  if (!mounted || typeof document === 'undefined') return null

  return createPortal(
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4${entered ? ' modal-open' : ''}`}
      id="cardModal"
    >
      <div
        aria-hidden="true"
        className="modal-backdrop absolute inset-0 bg-[#2C3E50]/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        aria-labelledby="modalTitle"
        aria-modal={open ? 'true' : undefined}
        className="modal-panel relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl"
        id="modalPanel"
        ref={panelRef}
        role="dialog"
        tabIndex={-1}
      >
        <header className="flex items-center justify-between border-b border-slate-100 p-6 pb-4">
          <div>
            <h2 className="text-xl font-extrabold text-[#2C3E50]" id="modalTitle">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs font-medium text-slate-500" id="modalSubtitle">
                {subtitle}
              </p>
            )}
          </div>
          <button
            aria-label="Tutup detail"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 sm:h-10 sm:w-10"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        <div className="custom-scrollbar flex-1 overflow-y-auto p-6 pt-5">
          {children}
        </div>

        <footer className="flex justify-end border-t border-slate-100 bg-slate-50/50 p-5">
          <button
            className="min-h-[44px] rounded-full bg-[#2C3E50] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1A252F] sm:min-h-0"
            onClick={onClose}
            type="button"
          >
            Tutup Detail
          </button>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
