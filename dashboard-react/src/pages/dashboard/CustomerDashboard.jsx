import { useState } from 'react'
import ActivityList from '../../components/dashboard/ActivityList.jsx'
import AnimatedValue from '../../components/dashboard/AnimatedValue.jsx'
import BarChart from '../../components/dashboard/BarChart.jsx'
import CardDetailModal from '../../components/dashboard/CardDetailModal.jsx'
import DashboardCard from '../../components/dashboard/DashboardCard.jsx'
import MetricCard from '../../components/dashboard/MetricCard.jsx'

export const SEARCH_CHART = {
  labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
  series: [{ name: 'Pencarian', values: [9, 13, 7, 19, 15, 13, 10] }],
  height: 180,
}

export const RESERVATION_CHART = {
  labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
  series: [{ name: 'Reservasi', values: [1, 2, 1, 3, 2, 2, 1] }],
  height: 112,
}

export const CARD_DATA = [
  {
    title: 'Ringkasan Aktivitas Konsumen',
    value: '18 Reservasi',
    summary: 'Aktif: 3 • Ulasan: 11 • Selesai: 15',
    id: 'WLK-7702',
    modalValue: '18',
    modalSubtitle: 'Total Reservasi',
    items: [
      { k: 'Reservasi Aktif', v: '3' },
      { k: 'Ulasan', v: '11' },
      { k: 'Selesai', v: '15' },
      { k: 'Pencarian', v: '342' },
    ],
    list: [
      { k: '10:30', v: 'Reservasi Indomie x2' },
      { k: '11:45', v: 'Reservasi Telur 1kg' },
      { k: '09:20', v: 'Ulasan Warung Bu Siti' },
    ],
  },
  {
    title: 'Tren Pencarian Barang',
    value: '86 Pencarian / Minggu',
    modalValue: '86',
    modalSubtitle: 'Pencarian / Minggu',
    items: [
      { k: 'Hari Tersibuk', v: 'Kamis (19)' },
      { k: 'Rata-rata / Hari', v: '12' },
      { k: 'Kategori Teratas', v: 'Makanan instan' },
      { k: 'Produk Teratas', v: 'Indomie Goreng' },
    ],
    chart: SEARCH_CHART,
    chartLabel: 'Tren pencarian per hari',
    chartPeriod: 'Mingguan',
    list: [
      { k: 'Makanan instan', v: '38 (44%)' },
      { k: 'Bahan pokok', v: '24 (28%)' },
      { k: 'Minuman', v: '16 (19%)' },
    ],
  },
  {
    title: 'Reservasi Saya',
    value: '3 Reservasi',
    summary: 'Siap diambil: 2 • Menunggu: 1',
    estimate: 'Rp 45.700',
    modalValue: '3',
    modalSubtitle: 'Reservasi Aktif',
    items: [
      { k: 'Siap Diambil', v: '2' },
      { k: 'Menunggu', v: '1' },
      { k: 'Estimasi', v: 'Rp 45.700' },
      { k: 'Ambil', v: '12 menit' },
    ],
    chart: RESERVATION_CHART,
    chartLabel: 'Reservasi per hari',
    chartPeriod: '7 hari terakhir',
    list: [
      { k: 'WLK-7702', v: 'Bu Siti • Indomie x2 • Rp 6.200 • 12:15' },
      { k: 'WLK-7703', v: 'Bu Siti • Telur 1kg • Rp 27.500 • 12:45' },
      { k: 'WLK-7704', v: 'Pak Dedi • Air 600ml x4 • Rp 12.000 • 13:00' },
    ],
  },
  {
    title: 'Aktivitas & Riwayat Terbaru',
    value: '8 aktivitas',
    modalValue: '8',
    modalSubtitle: 'Aktivitas Terbaru',
    items: [
      { k: 'Reservasi', v: '3' },
      { k: 'Ulasan', v: '1' },
      { k: 'Pencarian', v: '4' },
      { k: 'Total', v: '8' },
    ],
    list: [
      { k: 'Indomie Goreng', v: 'Siap Diambil • 10:30' },
      { k: 'Telur Ayam', v: 'Menunggu Toko • 11:45' },
      { k: 'Ulasan', v: 'Bintang 5 • 09:20' },
    ],
  },
  {
    title: 'Rekomendasi Toko & Barang Terdekat',
    cardLabel: 'Toko & Barang di Sekitarmu',
    value: '5 Toko Terdekat',
    modalValue: '5',
    modalSubtitle: 'Toko Terdekat',
    items: [
      { k: 'Radius', v: '1 km' },
      { k: 'Produk Tersedia', v: '128' },
      { k: 'Harga Rata-rata', v: 'Rp 18.400' },
    ],
    list: [
      { k: 'Warung Bu Ani', v: '250 m • Rp 3.500' },
      { k: 'Warung Pak Dedi', v: '420 m • Rp 3.200' },
      { k: 'Toko Maju', v: '700 m • Rp 3.300' },
    ],
  },
]

const ACTIVITIES = [
  {
    icon: '🍜',
    title: 'Indomie Goreng Reguler (2 bungkus)',
    meta: 'Reservasi • 10:30 WIB',
    status: 'Siap Diambil',
    value: 'Rp 6.200',
  },
  {
    icon: '🥚',
    title: 'Telur Ayam Ras 1kg (1 kg)',
    meta: 'Reservasi • 11:45 WIB',
    status: 'Menunggu Toko',
    statusTone: 'alert',
    value: 'Rp 27.500',
    valueTone: 'alert',
    rowTone: 'alert',
  },
  {
    icon: '⭐',
    title: 'Ulasan Warung Bu Siti',
    meta: 'Ulasan • 09:20 WIB',
    status: '★★★★★',
    value: 'Terkirim',
  },
]

const NEARBY_AVATARS = [
  { initials: 'BA', title: 'Warung Bu Ani', className: 'bg-slate-300 text-slate-700 text-[10px]' },
  { initials: 'PD', title: 'Warung Pak Dedi', className: 'bg-rose-200 text-[#B91C1C] text-[10px]' },
  { initials: 'TM', title: 'Toko Maju', className: 'bg-amber-200 text-amber-900 text-[10px]' },
  { initials: '+2', title: undefined, className: 'bg-[#2C3E50] text-white text-[9px]' },
]

const NEARBY_STORES = [
  ['Warung Bu Ani • 250 m', 'Rp 3.500', 'text-[#C0392B] bg-[#FDEAEA]'],
  ['Warung Pak Dedi • 420 m', 'Rp 3.200', 'text-[#C0392B] bg-[#FDEAEA]'],
  ['Toko Maju • 700 m', 'Rp 3.300', 'text-amber-700 bg-amber-100'],
]

export default function CustomerDashboard() {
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
                Ringkasan Aktivitas Konsumen
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#FDEAEA] text-[#C0392B]">
                Aktif
              </span>
            </div>
            <MetricCard
              eyebrow="Student Pass"
              title="WarLok Mahasiswa"
              metricLabel="Total Reservasi Pernah Dibuat"
              value={<AnimatedValue value="18 Reservasi" />}
              summary="Aktif: 3 • Ulasan: 11 • Selesai: 15"
              progress={83.3}
              progressLabel="Capaian aktivitas konsumen"
              footerLeft="AKTIF • KELOMPOK 6"
              footerRight="ID: WLK-7702"
            >
              <span className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center icon-bounce">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 8h12l-1 12H7L6 8Z" />
                  <path d="M9 8V6a3 3 0 1 1 6 0v2" />
                </svg>
              </span>
            </MetricCard>
          </div>
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500">Pencarian Barang Hari Ini</p>
              <p className="text-xl font-extrabold text-[#2C3E50] tracking-tight mt-0.5">
                <AnimatedValue value="24 Pencarian" />
              </p>
            </div>
            <span className="flex items-center gap-1 bg-[#FDEAEA] text-[#C0392B] px-3 py-1.5 rounded-full text-xs font-bold">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="18 15 12 9 6 15" />
              </svg>
              <span><AnimatedValue value="+8.2%" /></span>
            </span>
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
                <h3 className="font-extrabold text-[#2C3E50] text-base">Tren Pencarian Barang</h3>
                <p className="text-xs text-slate-500 font-medium">Kategori &amp; barang yang sering dicari</p>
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
                <AnimatedValue value="86" />
              </span>
              <span className="text-xs font-semibold text-slate-500">Pencarian / Minggu</span>
            </div>
            <div className="relative h-48 pt-4">
              <BarChart config={SEARCH_CHART} ariaLabel="Tren pencarian per hari" />
            </div>
          </div>
          <div className="mt-4 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#E74C3C]" />
              Paling dicari: Makanan instan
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
              <h3 className="font-extrabold text-[#2C3E50] text-base">Reservasi Saya</h3>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FDEAEA] text-[#C0392B] border border-[#E74C3C]/20 flex items-center gap-1">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#E74C3C]" />
                Siap Diambil
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mb-4">Ambil &amp; bayar langsung di toko</p>
            <div className="bg-slate-50 border border-slate-200/70 rounded-3xl p-5 mb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-4xl font-extrabold tracking-tight text-[#2C3E50]">
                    <AnimatedValue value="3" />
                  </span>{' '}
                  <span className="text-base font-bold text-[#C0392B] ml-1">Reservasi</span>
                </div>
                <span className="text-xs font-bold text-slate-600 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                  Est. Rp 45.700
                </span>
              </div>
              <div className="relative h-28 mt-4">
                <BarChart config={RESERVATION_CHART} ariaLabel="Reservasi per hari" />
              </div>
            </div>
            <div className="text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2 mb-4 px-1">
              <span>
                Siap diambil: <strong className="text-[#2C3E50]">2</strong> • Menunggu:{' '}
                <strong className="text-[#2C3E50]">1</strong>
              </span>
              <span className="text-[#2C3E50] font-semibold">Ambil 12 mnt</span>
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
              Lihat Reservasi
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
                <h3 className="font-extrabold text-[#2C3E50] text-base">Aktivitas &amp; Riwayat Terbaru</h3>
                <p className="text-xs text-slate-500 font-medium">Reservasi, ulasan, dan pencarian terakhirmu</p>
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
            <ActivityList items={ACTIVITIES} ariaLabel="Aktivitas terbaru" />
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>Sinkron dengan aktivitas Showcase &amp; Reservasi</span>
            <span className="font-semibold text-[#2C3E50]">Akurasi preferensi: 92%</span>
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
                  Rekomendasi Terdekat
                </span>
                <h3 className="font-extrabold text-[#2C3E50] text-base mt-0.5">
                  Toko &amp; Barang di Sekitarmu
                </h3>
              </div>
              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-[#FDEAEA] text-[#C0392B] flex items-center justify-center font-bold text-xs shrink-0 icon-bounce"
              >
                📍
              </span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <div>
                <span className="text-4xl font-extrabold text-[#E74C3C]">
                  <AnimatedValue value="5" />
                </span>{' '}
                <span className="text-lg font-bold text-[#2C3E50] ml-1.5">Toko Terdekat</span>
              </div>
              <span className="text-xs font-semibold text-slate-500">Dalam radius 1 km</span>
            </div>
            <div className="bg-[#FDEAEA]/50 border border-[#E74C3C]/20 rounded-3xl p-4 mb-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-[#C0392B] uppercase tracking-wider">
                  Tersedia Sekarang
                </span>
                <div className="flex items-center -space-x-2">
                  {NEARBY_AVATARS.map((avatar) => (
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
                {NEARBY_STORES.map(([store, price, tone], index) => (
                  <div
                    key={store}
                    className={`flex items-center justify-between gap-2 text-xs py-1.5 ${
                      index < NEARBY_STORES.length - 1 ? 'border-b border-[#E74C3C]/15' : ''
                    }`}
                  >
                    <span className="font-bold text-[#2C3E50]">{store}</span>
                    <span className={`font-extrabold ${tone} px-2 py-0.5 rounded-full shrink-0`}>
                      {price}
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
              <path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            Buka Showcase &amp; Radius
          </button>
        </DashboardCard>
      </div>

      <CardDetailModal card={selected} roleLabel="KONSUMEN" onClose={() => setSelected(null)} />
    </>
  )
}
