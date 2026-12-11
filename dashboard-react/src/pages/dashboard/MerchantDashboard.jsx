import { useState } from 'react'
import ActivityList from '../../components/dashboard/ActivityList.jsx'
import AnimatedValue from '../../components/dashboard/AnimatedValue.jsx'
import BarChart from '../../components/dashboard/BarChart.jsx'
import CardDetailModal from '../../components/dashboard/CardDetailModal.jsx'
import DashboardCard from '../../components/dashboard/DashboardCard.jsx'
import MetricCard from '../../components/dashboard/MetricCard.jsx'

export const MERCHANT_VISITS_CHART = {
  labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
  series: [{ name: 'Pengunjung', values: [172, 140, 218, 340, 286, 162, 110] }],
  height: 180,
  period: 'Mingguan',
}

export const MERCHANT_RESERVATIONS_CHART = {
  labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
  series: [{ name: 'Reservasi', values: [38, 45, 41, 52, 47, 45, 45] }],
  height: 112,
  period: '7 hari terakhir',
}

export const MERCHANT_REVENUE_CHART = {
  labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
  series: [{ name: 'Pendapatan', values: [380000, 420000, 450000, 390000, 510000, 470000, 450000] }],
  height: 160,
  period: '7 hari terakhir',
  format: (value) => `Rp ${value.toLocaleString('id-ID')}`,
  valueFormat: (value) => `${value / 1000}rb`,
}

export const CARD_DATA = [
  {
    cardLabel: 'Target Penjualan Bulan Ini',
    title: 'Ringkasan Aktivitas Merchant',
    value: '+Rp 450.000',
    modalValue: '+Rp 450.000',
    modalSubtitle: 'Pendapatan Hari Ini',
    items: [
      { k: 'Total Omzet', v: 'Rp 12.850.000' },
      { k: 'Target Bulan Ini', v: 'Rp 20.000.000' },
      { k: 'Pencapaian Target', v: '64.25%' },
      { k: 'Pendapatan Hari Ini', v: '+Rp 450.000' },
    ],
    chart: MERCHANT_REVENUE_CHART,
    chartLabel: 'Tren pendapatan 7 hari terakhir',
    chartPeriod: '7 hari terakhir',
    list: [],
  },
  {
    title: 'Tren Kunjungan Mahasiswa',
    value: '1.428',
    modalValue: '1.428',
    modalSubtitle: 'Pengunjung / Minggu',
    items: [
      { k: 'Hari Tersibuk', v: 'Kamis (340)' },
      { k: 'Rata-rata / Hari', v: '204' },
      { k: 'Produk Teratas', v: 'Indomie Goreng' },
      { k: 'Sumber Data', v: 'Pencarian stok terdekat' },
    ],
    chart: MERCHANT_VISITS_CHART,
    chartLabel: 'Tren kunjungan mahasiswa',
    chartPeriod: 'Mingguan',
    list: [
      { k: 'Indomie Goreng', v: '412 pencarian' },
      { k: 'Telur Ayam 1kg', v: '286 pencarian' },
      { k: 'Air Mineral 600ml', v: '198 pencarian' },
    ],
  },
  {
    title: 'Antrean Reservasi Aktif',
    value: '45',
    modalValue: '45',
    modalSubtitle: 'Pesanan',
    items: [
      { k: 'Estimasi Nilai', v: 'Rp 680.000' },
      { k: 'Rata-rata Tunggu', v: '12 menit' },
      { k: 'Tepat Waktu', v: '96%' },
      { k: 'Status', v: 'Siap Diambil' },
    ],
    chart: MERCHANT_RESERVATIONS_CHART,
    chartLabel: 'Antrean reservasi 7 hari terakhir',
    chartPeriod: '7 hari terakhir',
    list: [
      { k: 'WLK-8821', v: 'Rian • Indomie x5 • Rp 15.500 • 12:15' },
      { k: 'WLK-8822', v: 'Siti • Telur 1kg • Rp 27.500 • 12:25' },
      { k: 'WLK-8823', v: 'Bayu • Beras 5kg • Rp 69.500 • 12:40' },
    ],
  },
  {
    title: 'Aktivitas Terbaru & Validasi Komunitas',
    value: '12',
    modalValue: '12',
    modalSubtitle: 'Laporan Hari Ini',
    items: [
      { k: 'Laporan Masuk', v: '12' },
      { k: 'Sesuai', v: '9' },
      { k: 'Kosong', v: '3' },
    ],
    list: [
      { k: 'Indomie Goreng', v: 'Laporan: Sesuai • 10:30' },
      { k: 'Gas Elpiji 3kg', v: 'Laporan: Kosong • 11:45' },
      { k: 'Air Mineral', v: 'Laporan: Sesuai • 10:15' },
      { k: 'Tolak Angin', v: 'Laporan: Menipis • 09:40' },
    ],
  },
  {
    cardLabel: 'Total Item Hampir Habis',
    title: 'Peringatan Kebutuhan Stok',
    value: '4',
    modalValue: '4',
    modalSubtitle: 'Barang Urgent',
    items: [
      { k: 'Total Item', v: '4' },
      { k: 'Stok Menipis', v: '3' },
      { k: 'Stok Habis', v: '1' },
    ],
    list: [
      { k: 'Tolak Angin Cair', v: 'Sisa 2 Sachet (Min: 10)' },
      { k: 'Telur Ayam', v: 'Sisa 0.5 Kg (Min: 5 Kg)' },
      { k: 'Beras Ramos', v: 'Sisa 1 Karung (Min: 5)' },
      { k: 'Gas Elpiji 3kg Melon', v: 'Habis • 0 Tabung (Min: 5)' },
    ],
  },
]

const ACTIVITIES = [
  {
    icon: '🍜',
    title: 'Indomie Goreng Reguler',
    meta: 'Sembako • 10:30 WIB',
    status: 'Sesuai',
    value: 'x5 Bungkus',
  },
  {
    icon: '🔥',
    title: 'Gas Elpiji 3kg Melon',
    meta: 'Kebutuhan • 11:45 WIB',
    status: 'Dilaporkan Kosong',
    statusTone: 'alert',
    value: 'x1 Tabung',
    valueTone: 'alert',
    rowTone: 'alert',
  },
  {
    icon: '💧',
    title: 'Air Mineral Le Minerale 1.5L',
    meta: 'Minuman • 10:15 WIB',
    status: 'Sesuai',
    value: 'x12 Botol',
  },
]

const URGENT_AVATARS = [
  { initials: 'R', title: 'Rian (Teknik)', className: 'bg-slate-300 text-slate-700 text-[10px]' },
  { initials: 'S', title: 'Siti (Farmasi)', className: 'bg-rose-200 text-[#B91C1C] text-[10px]' },
  { initials: 'B', title: 'Bayu (Fikom)', className: 'bg-amber-200 text-amber-900 text-[10px]' },
  { initials: '+2', title: undefined, className: 'bg-[#2C3E50] text-white text-[9px]' },
]

const URGENT_STOCKS = [
  ['Tolak Angin Cair (Pack)', 'Sisa 2 Sachet', 'text-[#C0392B] bg-[#FDEAEA]'],
  ['Telur Ayam Negeri', 'Sisa 0.5 Kg', 'text-[#C0392B] bg-[#FDEAEA]'],
  ['Beras Ramos Setra 5kg', 'Sisa 1 Karung', 'text-amber-700 bg-amber-100'],
]

export default function MerchantDashboard() {
  const [selected, setSelected] = useState(null)

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
        <DashboardCard
          entranceIndex={0}
          label={CARD_DATA[0].cardLabel}
          onOpen={() => setSelected(CARD_DATA[0])}
          className="p-6 lg:col-span-4 flex flex-col justify-between hover:shadow-lg transition-shadow"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Target Penjualan Bulan Ini
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FDEAEA] text-[#C0392B]">
                Aktif
              </span>
            </div>
            <MetricCard
              eyebrow="Digital Merchant Card"
              title="WarLok Digital"
              metricLabel="Capaian Omzet Digital"
              value={<AnimatedValue value="Rp 12.850.000" />}
              summary="Target: Rp 20.000.000 (64.25%)"
              progress={64.25}
              progressLabel="Capaian target omzet bulan ini"
              footerLeft="AKTIF • WARUNG BAROKAH"
              footerRight="ID: WLK-8821"
            >
              <div className="w-8 h-6 rounded-md bg-amber-300/85 border border-amber-200/50 flex items-center justify-center icon-bounce">
                <div className="w-4 h-3 border border-amber-900/40 rounded-sm" />
              </div>
              <svg className="w-5 h-5 text-white/80" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8.5 16.5a5 5 0 0 1 0-9" />
                <path d="M12 19a9 9 0 0 0 0-14" />
              </svg>
            </MetricCard>
          </div>
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500">Pendapatan Hari Ini</p>
              <p className="text-xl font-extrabold text-[#2C3E50] tracking-tight mt-0.5">
                <AnimatedValue value="+Rp 450.000" />
              </p>
            </div>
            <div className="flex items-center gap-1 bg-[#FDEAEA] text-[#C0392B] px-3 py-1.5 rounded-full text-xs font-bold">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="18 15 12 9 6 15" />
              </svg>
              <span><AnimatedValue value="+12.8%" /></span>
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
                <h3 className="font-extrabold text-[#2C3E50] text-base">Tren Kunjungan Mahasiswa</h3>
                <p className="text-xs text-slate-500 font-medium">Berdasarkan pencarian stok terdekat</p>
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
                <AnimatedValue value="1.428" />
              </span>
              <span className="text-xs font-semibold text-slate-500">Pengunjung / Minggu</span>
            </div>
            <div className="relative h-48 pt-4">
              <BarChart config={MERCHANT_VISITS_CHART} ariaLabel="Tren kunjungan mahasiswa" />
            </div>
          </div>
          <div className="mt-4 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#E74C3C]" />
              Hari terpadat: Kamis (Pra-Kuliah Umum)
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
              <h3 className="font-extrabold text-[#2C3E50] text-base">Antrean Reservasi Aktif</h3>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FDEAEA] text-[#C0392B] border border-[#E74C3C]/20 flex items-center gap-1">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#E74C3C]" />
                Siap Diambil
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mb-4">Reservasi dikunci • bayar langsung di toko</p>
            <div className="bg-slate-50 border border-slate-200/70 rounded-3xl p-5 mb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-4xl font-extrabold tracking-tight text-[#2C3E50]">
                    <AnimatedValue value="45" />
                  </span>{' '}
                  <span className="text-base font-bold text-[#C0392B] ml-1">Pesanan</span>
                </div>
                <span className="text-xs font-bold text-slate-600 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                  Est. Rp 680.000
                </span>
              </div>
              <div className="relative h-28 mt-4">
                <BarChart config={MERCHANT_RESERVATIONS_CHART} ariaLabel="Antrean reservasi 7 hari terakhir" />
              </div>
            </div>
            <div className="text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2 mb-4 px-1">
              <span>
                Rata-rata waktu tunggu: <strong className="text-[#2C3E50]">12 menit</strong>
              </span>
              <span className="text-[#2C3E50] font-semibold">Tepat Waktu 96%</span>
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
              Proses Ambil
            </button>
            <button
              type="button"
              className="btn-press min-h-[44px] w-full py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#2C3E50] font-bold text-xs transition sm:min-h-0"
            >
              Batalkan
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
                <h3 className="font-extrabold text-[#2C3E50] text-base">
                  Aktivitas Terbaru &amp; Validasi Komunitas
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Laporan mahasiswa sekitar kosan &amp; kampus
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
            <ActivityList items={ACTIVITIES} ariaLabel="Aktivitas terbaru dan validasi komunitas" />
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>Diverifikasi oleh 28 mahasiswa aktif Telkom University</span>
            <span className="font-semibold text-[#2C3E50]">Skor Akurasi Warung: 98%</span>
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
                  Peringatan Kebutuhan
                </span>
                <h3 className="font-extrabold text-[#2C3E50] text-base mt-0.5">Total Item Hampir Habis</h3>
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
                  <AnimatedValue value="4" />
                </span>{' '}
                <span className="text-lg font-bold text-[#2C3E50] ml-1.5">Barang Urgent</span>
              </div>
              <span className="text-xs font-semibold text-slate-500">Segera belanja ke grosir</span>
            </div>
            <div className="bg-[#FDEAEA]/50 border border-[#E74C3C]/20 rounded-3xl p-4 mb-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-[#C0392B] uppercase tracking-wider">
                  Permintaan Mahasiswa
                </span>
                <div className="flex items-center -space-x-2">
                  {URGENT_AVATARS.map((avatar) => (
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
                {URGENT_STOCKS.map(([item, stock, tone], index) => (
                  <div
                    key={item}
                    className={`flex items-center justify-between gap-2 text-xs py-1.5 ${
                      index < URGENT_STOCKS.length - 1 ? 'border-b border-[#E74C3C]/15' : ''
                    }`}
                  >
                    <span className="font-bold text-[#2C3E50]">{item}</span>
                    <span className={`font-extrabold ${tone} px-2 py-0.5 rounded-full shrink-0`}>
                      {stock}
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
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            Buat Catatan Kulakan Grosir
          </button>
        </DashboardCard>
      </div>

      <CardDetailModal card={selected} roleLabel="MERCHANT" onClose={() => setSelected(null)} />
    </>
  )
}
