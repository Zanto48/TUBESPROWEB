import AnimatedValue from './AnimatedValue.jsx'
import BarChart from './BarChart.jsx'
import DashboardDialog from './DashboardDialog.jsx'

export default function CardDetailModal({ card, roleLabel, onClose }) {
  return (
    <DashboardDialog
      open={Boolean(card)}
      title={card?.title}
      subtitle={card?.modalSubtitle}
      onClose={onClose}
    >
      {card && (
        <>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl border border-slate-200/70 bg-slate-50 p-4">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {card.modalSubtitle}
              </p>
              <p className="text-3xl font-extrabold tracking-tight text-[#2C3E50]">
                <AnimatedValue value={card.modalValue ?? card.value} />
              </p>
            </div>
            <span className="rounded-full bg-[#FDEAEA] px-2.5 py-1 text-[10px] font-bold text-[#C0392B]">
              {roleLabel}
            </span>
          </div>

          {(card.items?.length ?? 0) > 0 && (
            <div className="mb-4 grid grid-cols-2 gap-3">
              {card.items.map((item) => (
                <div key={item.k} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {item.k}
                  </p>
                  <p className="mt-0.5 break-words text-lg font-extrabold text-[#2C3E50]">
                    <AnimatedValue value={item.v} />
                  </p>
                </div>
              ))}
            </div>
          )}

          {card.chart && (
            <div className="mb-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Tren Data • {card.chartPeriod}
              </p>
              <div className="relative h-40">
                <BarChart config={card.chart} ariaLabel={card.chartLabel} />
              </div>
            </div>
          )}

          {(card.list?.length ?? 0) > 0 && (
            <div>
              <p className="mb-2 text-xs font-bold text-[#2C3E50]">Detail Riwayat / Daftar</p>
              <div className="space-y-2">
                {card.list.map((item) => (
                  <div
                    key={item.k}
                    className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2"
                  >
                    <span className="text-xs font-bold text-[#2C3E50]">{item.k}</span>
                    <span className="text-[11px] font-semibold text-slate-500">{item.v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="mt-4 text-[10px] font-medium text-slate-500">
            Data demonstrasi WarLok Analitik. Bukan data real-time.
          </p>
        </>
      )}
    </DashboardDialog>
  )
}
