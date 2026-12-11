import { useEffect, useId, useState } from 'react'
import AdminDashboard from './AdminDashboard.jsx'
import CustomerDashboard from './CustomerDashboard.jsx'
import MerchantDashboard from './MerchantDashboard.jsx'

const ROLES = [
  {
    id: 'merchant',
    label: 'Merchant',
    title: 'WarLok - Dasbor Pemilik Warung Barokah',
    Component: MerchantDashboard,
  },
  {
    id: 'konsumen',
    label: 'Konsumen',
    title: 'WarLok - Ringkasan Aktivitas Konsumen',
    Component: CustomerDashboard,
  },
  {
    id: 'admin',
    label: 'Admin',
    title: 'WarLok - Ringkasan Sistem WarLok',
    Component: AdminDashboard,
  },
]

export default function DashboardEntry() {
  // Demo-only role switcher in memory; backend auth remains the real authorization boundary.
  const [role, setRole] = useState('merchant')
  const baseId = useId()
  const activeRole = ROLES.find((entry) => entry.id === role) ?? ROLES[0]
  const ActiveDashboard = activeRole.Component

  useEffect(() => {
    document.title = activeRole.title
  }, [activeRole.title])

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-4 md:p-6 lg:p-7">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-[28px] border border-[#E2E8F0] bg-white px-5 py-3.5 shadow-[0_4px_20px_-2px_rgba(44,62,80,0.05)]">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#C0392B]">
              WarLok Dashboard Analitik
            </p>
            <p className="text-xs font-medium text-slate-500">
              Pratinjau Demo Role · Bukan Otorisasi · Data Demonstrasi
            </p>
          </div>
          <div
            aria-label="Pilih peran pratinjau dashboard"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-slate-100 p-1 text-xs font-bold"
            role="tablist"
          >
            {ROLES.map((item) => {
              const selected = item.id === activeRole.id
              return (
                <button
                  key={item.id}
                  aria-controls={`${baseId}-panel`}
                  aria-selected={selected}
                  className={`btn-press min-h-[44px] rounded-xl px-4 py-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C0392B] sm:min-h-0 sm:py-2 ${
                    selected
                      ? 'bg-[#C0392B] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white/70 hover:text-[#2C3E50]'
                  }`}
                  id={`${baseId}-tab-${item.id}`}
                  onClick={() => setRole(item.id)}
                  role="tab"
                  type="button"
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </header>

        <main className="flex-1 w-full flex flex-col gap-5">
          <div
            key={activeRole.id}
            aria-labelledby={`${baseId}-tab-${activeRole.id}`}
            className="role-transition-in"
            id={`${baseId}-panel`}
            role="tabpanel"
          >
            <ActiveDashboard />
          </div>
        </main>
      </div>
    </div>
  )
}
