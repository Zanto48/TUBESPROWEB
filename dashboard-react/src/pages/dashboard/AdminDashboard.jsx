import { useState } from 'react'
import ActivityList from '../../components/dashboard/ActivityList.jsx'
import AnimatedValue from '../../components/dashboard/AnimatedValue.jsx'
import BarChart from '../../components/dashboard/BarChart.jsx'
import CardDetailModal from '../../components/dashboard/CardDetailModal.jsx'
import DashboardCard from '../../components/dashboard/DashboardCard.jsx'
import MetricCard from '../../components/dashboard/MetricCard.jsx'

export const ADMIN_ACTIVITY_CHART = {
  labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
  series: [{ name: 'Aksi', values: [410, 550, 320, 820, 700, 470, 150] }],
  height: 180,
  period: 'Mingguan',
}

export const ADMIN_VERIFICATION_CHART = {
  labels: ['Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov'],
  series: [
    { name: 'Diajukan', values: [4, 5, 6, 7, 8, 12], color: '#2C3E50' },
    { name: 'Diterima', values: [2, 3, 4, 5, 6, 8], color: '#64748B' },
    { name: 'Ditolak', values: [1, 1, 0, 1, 1, 0], color: '#E74C3C' },
  ],
  height: 128,
  period: '6 bulan terakhir',
}

export const ADMIN_GROWTH_CHART = {
  labels: ['Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov'],
  series: [{ name: 'Pengguna', values: [980, 1040, 1100, 1160, 1220, 1284] }],
  height: 160,
  period: '6 bulan terakhir',
}

export const CARD_DATA = [
  {
    title: 'Ringkasan Sistem WarLok',
    value: '1.284 Pengguna',
    modalValue: '1.284',
    modalSubtitle: 'Total Pengguna',
    items: [
      { k: 'Merchant', v: '46' },
      { k: 'Konsumen', v: '1.231' },
      { k: 'Admin', v: '7' },
      { k: 'Toko Aktif', v: '38' },
    ],
    chart: ADMIN_GROWTH_CHART,
    chartLabel: 'Pertumbuhan pengguna 6 bulan terakhir',
    chartPeriod: '6 bulan terakhir',
    list: [],
  },
  {
    title: 'Tren Aktivitas Platform',
    value: '3.420 Aksi / Minggu',
    modalValue: '3.420',
    modalSubtitle: 'Aksi / Minggu',
    items: [
      { k: 'Hari Tersibuk', v: 'Kamis (820)' },
      { k: 'Rata-rata / Hari', v: '489' },
      { k: 'Transaksi', v: '512' },
      { k: 'Pendaftaran', v: '32' },
    ],
    chart: ADMIN_ACTIVITY_CHART,
    chartLabel: 'Tren aktivitas platform mingguan',
    chartPeriod: 'Mingguan',
    list: [],
  },
  {
    title: 'Verifikasi Merchant',
    value: '8 Pengajuan',
    modalValue: '8',
    modalSubtitle: 'Pengajuan',
    items: [
      { k: 'Menunggu', v: '3' },
      { k: 'Diterima', v: '42' },
      { k: 'Ditolak', v: '4' },
      { k: 'Rata-rata', v: '1,4 hari' },
    ],
    chart: ADMIN_VERIFICATION_CHART,
    chartLabel: 'Tren verifikasi merchant 6 bulan terakhir',
    chartPeriod: '6 bulan terakhir',
    list: [
      { k: 'Berkah Jaya', v: 'Hendra • 12 Nov • Menunggu' },
      { k: 'Warung Bu Siti', v: 'Siti Aminah • 28 Okt • Diterima' },
      { k: 'Toko Makmur', v: 'Joko • 25 Okt • Diterima' },
    ],
  },
  {
    title: 'Aktivitas Terbaru Platform',
    value: '12 Aktivitas Hari Ini',
    modalValue: '12',
    modalSubtitle: 'Aktivitas Hari Ini',
    items: [
      { k: 'Pengguna', v: '12' },
      { k: 'Toko', v: '1' },
      { k: 'Reservasi', v: '45' },
      { k: 'Ulasan', v: '7' },
    ],
    list: [
      { k: 'Pendaftaran', v: 'Konsumen baru • 10:30' },
      { k: 'Pengajuan Toko', v: 'Sembako Berkah Jaya • 11:45' },
      { k: 'Reservasi', v: 'WLK-8821 • 10:15' },
    ],
  },
  {
    cardLabel: 'Laporan Menunggu Tinjauan',
    title: 'Peringatan & Moderasi',
    value: '13 Item',
    modalValue: '13',
    modalSubtitle: 'Item Menunggu Tinjauan',
    items: [
      { k: 'Perlu Tinjauan', v: '13' },
      { k: 'Selesai Hari Ini', v: '2' },
      { k: 'Rata-rata Respons', v: '3,2 jam' },
    ],
    list: [
      { k: 'Stok fiktif Gas LPG 3kg', v: '8 laporan' },
      { k: 'Toko menunggu verifikasi', v: '3 toko' },
      { k: 'Ulasan negatif berulang', v: '2 ulasan' },
    ],
  },
]

const ACTIVITIES = [
  {
    icon: '👤',
    title: 'Pendaftaran pengguna baru (12)',
    meta: 'Pengguna • 10:30 WIB',
    status: 'Konsumen',
    value: '+12',
  },
  {
    icon: '🏪',
    title: 'Pengajuan toko Sembako Berkah Jaya',
    meta: 'Merchant • 11:45 WIB',
    status: 'Menunggu',
    statusTone: 'alert',
    value: '1 Toko',
    valueTone: 'alert',
    rowTone: 'alert',
  },
  {
    icon: '🛒',
    title: 'Reservasi WLK-8821 dibuat',
    meta: 'Reservasi • 10:15 WIB',
    status: 'Aktif',
    value: '45 Antrean',
  },
  {
    icon: '⭐',
    title: 'Ulasan & laporan stok masuk (7)',
    meta: 'Ulasan • 09:50 WIB',
    status: 'Perlu Moderasi',
    statusTone: 'alert',
    value: '2 Laporan',
    valueTone: 'alert',
    rowTone: 'neutral',
  },
]

const MODERATOR_AVATARS = [
  { initials: 'M1', title: 'Moderator 1', className: 'bg-slate-300 text-slate-700 text-[10px]' },
  { initials: 'M2', title: 'Moderator 2', className: 'bg-rose-200 text-[#B91C1C] text-[10px]' },
  { initials: 'M3', title: 'Moderator 3', className: 'bg-amber-200 text-amber-900 text-[10px]' },
  { initials: '+2', title: undefined, className: 'bg-[#2C3E50] text-white text-[9px]' },
]

const MODERATION_ITEMS = [
  ['Stok fiktif Gas LPG 3kg', '8 Laporan', 'text-[#C0392B] bg-[#FDEAEA]'],
  ['Toko menunggu verifikasi', '3 Toko', 'text-[#C0392B] bg-[#FDEAEA]'],
  ['Ulasan negatif berulang', '2 Ulasan', 'text-amber-700 bg-amber-100'],
]

export default function AdminDashboard() {
  const [selected, setSelected] = useState(null)

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
        <DashboardCard
          entranceIndex={0}
          label={CARD_DATA[0].title}
          onOpen={() => setSelected(CARD_DATA[0])}
          className="p-6 lg:col-span-4 flex flex-col justify-between hover:shadow-lg transition-shadow"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Ringkasan Sistem WarLok
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FDEAEA] text-[#C0392B]">
                Aktif
              </span>
            </div>
            <MetricCard
              eyebrow="Platform Digital"
              title="WarLok System Card"
              metricLabel="Total Pengguna Terdaftar"
              value={<AnimatedValue value="1.284 Pengguna" />}
              summary="Merchant: 46 • Konsumen: 1.231 • Admin: 7 • Toko Aktif: 38"
              progress={82}
              progressLabel="Rasio toko aktif dan verifikasi"
              footerLeft="SISTEM • WARLOK"
              footerRight="ID: SYS-01"
            >
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center icon-bounce">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="4" width="7" height="7" rx="1.5" />
                  <rect x="13" y="4" width="7" height="7" rx="1.5" />
                  <rect x="4" y="13" width="7" height="7" rx="1.5" />
                  <rect x="13" y="13" width="7" height="7" rx="1.5" />
                </svg>
              </div>
            </MetricCard>
          </div>
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500">Aktivitas Hari Ini</p>
              <p className="text-xl font-extrabold text-[#2C3E50] tracking-tight mt-0.5">
                <AnimatedValue value="+156 Aksi" />
              </p>
            </div>
            <div className="flex items-center gap-1 bg-[#FDEAEA] text-[#C0392B] px-3 py-1.5 rounded-full text-xs font-bold">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="18 15 12 9 6 15" />
              </svg>
              <span><AnimatedValue value="+6.4%" /></span>
            </div>
          </div>
        </DashboardCard>

        <DashboardCard
          entranceIndex={1}
          label={CARD_DATA[1].title}
          onOpen={() => setSelected(CARD_DATA[1])}
          className="p-6 lg:col-span-4 flex flex-col justify-between hover:shadow-lg transition-shadow"
        >
          <div>
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 mb-4">
              <div className="min-w-0">
                <h3 className="font-extrabold text-[#2C3E50] text-base">Tren Aktivitas Platform</h3>
                <p className="text-xs text-slate-500 font-medium">
                  Pendaftaran &amp; interaksi seluruh pengguna
                </p>
              </div>
              <div className="bg-slate-100 p-1 rounded-full flex gap-1 sm:gap-0 text-xs font-bold shrink-0">
                <button
                  type="button"
                  className="btn-press min-h-[44px] min-w-[44px] px-3 py-1 rounded-full bg-[#C0392B] text-white shadow-sm transition sm:min-h-0 sm:min-w-0"
                >
                  Bulanan
                </button>
                <button
                  type="button"
                  className="btn-press min-h-[44px] min-w-[44px] px-3 py-1 rounded-full text-slate-600 hover:text-[#2C3E50] transition sm:min-h-0 sm:min-w-0"
                >
                  Tahunan
                </button>
              </div>
            </div>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-3xl font-extrabold text-[#2C3E50] tracking-tight">
                <AnimatedValue value="3.420" />
              </span>
              <span className="text-xs font-semibold text-slate-500">Aksi / Minggu</span>
            </div>
            <div className="relative h-48 pt-4">
              <BarChart config={ADMIN_ACTIVITY_CHART} ariaLabel="Tren aktivitas platform" />
            </div>
          </div>
          <div className="mt-4 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#E74C3C]" />
              Puncak: Kamis (12.00–15.00)
            </span>
            <span className="text-slate-500">Data demonstrasi</span>
          </div>
        </DashboardCard>

        <DashboardCard
          entranceIndex={2}
          label={CARD_DATA[2].title}
          onOpen={() => setSelected(CARD_DATA[2])}
          className="p-6 lg:col-span-4 flex flex-col justify-between hover:shadow-lg transition-shadow"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="font-extrabold text-[#2C3E50] text-base">Verifikasi Merchant</h3>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FDEAEA] text-[#C0392B] border border-[#E74C3C]/20 flex items-center gap-1">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#E74C3C]" />
                Perlu Tinjauan
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mb-4">
              Pengajuan toko menunggu verifikasi berkas
            </p>
            <div className="bg-slate-50 border border-slate-200/70 rounded-3xl p-5 mb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-4xl font-extrabold tracking-tight text-[#2C3E50]">
                    <AnimatedValue value="8" />
                  </span>{' '}
                  <span className="text-base font-bold text-[#C0392B] ml-1">Pengajuan</span>
                </div>
                <span className="text-xs font-bold text-slate-600 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                  3 Menunggu
                </span>
              </div>
              <div className="relative h-28 mt-4">
                <BarChart
                  config={ADMIN_VERIFICATION_CHART}
                  ariaLabel="Tren verifikasi merchant 6 bulan terakhir"
                />
              </div>
            </div>
            <div className="text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2 mb-4 px-1">
              <span>
                Diterima: <strong className="text-[#2C3E50]">42</strong> • Ditolak:{' '}
                <strong className="text-[#2C3E50]">4</strong>
              </span>
              <span className="text-[#2C3E50] font-semibold">Rata-rata 1,4 hari</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              className="btn-press min-h-[44px] w-full py-3 rounded-full bg-[#C0392B] text-white font-bold text-xs hover:bg-[#A93226] transition flex items-center justify-center gap-1.5 shadow-sm sm:min-h-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Tinjau
            </button>
            <button
              type="button"
              className="btn-press min-h-[44px] w-full py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#2C3E50] font-bold text-xs transition sm:min-h-0"
            >
              Lihat Semua
            </button>
          </div>
        </DashboardCard>

        <DashboardCard
          entranceIndex={3}
          label={CARD_DATA[3].title}
          onOpen={() => setSelected(CARD_DATA[3])}
          className="p-6 lg:col-span-7 flex flex-col justify-between hover:shadow-lg transition-shadow"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="min-w-0">
                <h3 className="font-extrabold text-[#2C3E50] text-base">Aktivitas Terbaru Platform</h3>
                <p className="text-xs text-slate-500 font-medium">
                  Pendaftaran pengguna, toko, reservasi &amp; ulasan
                </p>
              </div>
              <button
                type="button"
                className="min-h-[44px] min-w-[44px] px-1 -mx-1 text-xs font-bold text-[#C0392B] hover:underline flex items-center justify-center gap-1 shrink-0 sm:min-h-0 sm:min-w-0 sm:px-0 sm:mx-0 sm:py-1 sm:-my-1"
              >
                Lihat Semua
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
            <ActivityList items={ACTIVITIES} ariaLabel="Aktivitas terbaru platform" />
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>Ringkasan statis aktivitas semua role (mode demo)</span>
            <span className="font-semibold text-[#2C3E50]">Data demonstrasi</span>
          </div>
        </DashboardCard>

        <DashboardCard
          entranceIndex={4}
          label={CARD_DATA[4].cardLabel}
          onOpen={() => setSelected(CARD_DATA[4])}
          className="p-6 lg:col-span-5 flex flex-col justify-between hover:shadow-lg transition-shadow"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="min-w-0">
                <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Peringatan &amp; Moderasi
                </span>
                <h3 className="font-extrabold text-[#2C3E50] text-base mt-0.5">
                  Laporan Menunggu Tinjauan
                </h3>
              </div>
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-[#FDEAEA] text-[#C0392B] flex items-center justify-center font-bold text-xs shrink-0 icon-bounce"
              >
                ⚠️
              </span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <div>
                <span className="text-4xl font-extrabold tracking-tight text-[#E74C3C]">
                  <AnimatedValue value="13" />
                </span>{' '}
                <span className="text-lg font-bold text-[#2C3E50] ml-1.5">Item</span>
              </div>
              <span className="text-xs font-semibold text-slate-500">Perlu ditinjau hari ini</span>
            </div>
            <div className="bg-[#FDEAEA]/50 border border-[#E74C3C]/20 rounded-3xl p-4 mb-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-[#C0392B] uppercase tracking-wider">
                  Perlu Perhatian Admin
                </span>
                <div className="flex items-center -space-x-2">
                  {MODERATOR_AVATARS.map((avatar) => (
                    <div
                      key={avatar.initials}
                      className={`w-6 h-6 rounded-full font-bold flex items-center justify-center border-2 border-white ${avatar.className}`}
                      title={avatar.title}
                    >
                      {avatar.initials}
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                {MODERATION_ITEMS.map(([title, badge, tone], index) => (
                  <div
                    key={title}
                    className={`flex items-center justify-between gap-2 text-xs py-1.5 ${
                      index < MODERATION_ITEMS.length - 1 ? 'border-b border-[#E74C3C]/15' : ''
                    }`}
                  >
                    <span className="font-bold text-[#2C3E50]">{title}</span>
                    <span className={`font-extrabold ${tone} px-2 py-0.5 rounded-full shrink-0`}>
                      {badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn-press min-h-[44px] w-full py-3 rounded-full bg-[#2C3E50] text-white font-bold text-xs hover:bg-[#1A252F] transition flex items-center justify-center gap-2 sm:min-h-0"
          >
            <svg className="w-4 h-4 text-[#E74C3C]" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
              <path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
            </svg>
            Buka Panel Moderasi
          </button>
        </DashboardCard>
      </div>

      <CardDetailModal card={selected} roleLabel="ADMIN" onClose={() => setSelected(null)} />
    </>
  )
}
