import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import MerchantDashboard from '../MerchantDashboard.jsx'

describe('MerchantDashboard', () => {
  it('renders the five merchant cards in source order with demonstration data', () => {
    render(<MerchantDashboard />)
    const cards = screen.getAllByRole('group')

    expect(cards).toHaveLength(5)
    expect(cards.map((card) => card.getAttribute('aria-label'))).toEqual([
      'Target Penjualan Bulan Ini',
      'Tren Kunjungan Mahasiswa',
      'Antrean Reservasi Aktif',
      'Aktivitas Terbaru & Validasi Komunitas',
      'Total Item Hampir Habis',
    ])
    expect(cards[0].parentElement.className).toContain('grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5')
    expect(cards.map((card) => Array.from(card.classList).find((name) => name.startsWith('lg:col-span-')))).toEqual([
      'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-7', 'lg:col-span-5',
    ])

    expect(screen.getByText('Rp 12.850.000')).toBeTruthy()
    expect(screen.getByText('+Rp 450.000')).toBeTruthy()
    expect(screen.getByText('1.428')).toBeTruthy()
    expect(cards[2].querySelector('.text-4xl')?.textContent).toBe('45')
    expect(screen.getByText('Indomie Goreng Reguler')).toBeTruthy()
    expect(screen.getByText('Gas Elpiji 3kg Melon')).toBeTruthy()
    expect(screen.getByText('Tolak Angin Cair (Pack)')).toBeTruthy()
    expect(screen.getByText('Reservasi dikunci • bayar langsung di toko')).toBeTruthy()
    expect(screen.queryByText(/QRIS/i)).toBeNull()
    expect(screen.getByText('Diverifikasi oleh 28 mahasiswa aktif Telkom University')).toBeTruthy()
    expect(screen.queryByText(/UNPAD|ITB Jatinangor/i)).toBeNull()
  })

  it('preserves SVG, progress bar, avatar, and stagger entrance affordances', () => {
    render(<MerchantDashboard />)
    const cards = screen.getAllByRole('group')

    expect(cards[0].querySelectorAll('svg')).toHaveLength(2)
    expect(screen.getByRole('progressbar', { name: 'Capaian target omzet bulan ini' }).getAttribute('aria-valuenow')).toBe('64.25')
    expect(cards[2].querySelector('button svg')).toBeTruthy()
    expect(cards[3].querySelector('button svg')).toBeTruthy()
    expect(cards[4].querySelector('button svg')).toBeTruthy()
    expect(cards[4].querySelectorAll('[title]')).toHaveLength(3)

    cards.forEach((card, index) => {
      expect(card.className).toContain('anim-fade-up')
      expect(card.style.animationDelay).toBe(`${index * 70}ms`)
    })
  })

  it('opens Card 0 modal with consistent +Rp 450.000 daily revenue and revenue chart', () => {
    render(<MerchantDashboard />)
    fireEvent.click(screen.getByRole('group', { name: 'Target Penjualan Bulan Ini' }))

    const dialog = screen.getByRole('dialog')
    const chart = dialog.querySelector('svg[aria-label="Tren pendapatan 7 hari terakhir"]')

    expect(screen.getByRole('heading', { name: 'Ringkasan Aktivitas Merchant' })).toBeTruthy()
    expect(screen.getByText('MERCHANT')).toBeTruthy()
    expect(dialog.textContent).toContain('+Rp 450.000')
    expect(dialog.textContent).not.toContain('Rp 1.200.000')
    expect(dialog.textContent).toContain('64.25%')
    expect(chart.getAttribute('viewBox')).toBe('0 0 360 160')
    expect(Array.from(chart.querySelectorAll('.bar-rect'), (bar) => bar.getAttribute('aria-label'))).toEqual([
      'Sen: Rp 380.000',
      'Sel: Rp 420.000',
      'Rab: Rp 450.000',
      'Kam: Rp 390.000',
      'Jum: Rp 510.000',
      'Sab: Rp 470.000',
      'Min: Rp 450.000',
    ])
  })

  it('opens the remaining four merchant modals with complete baseline details', () => {
    render(<MerchantDashboard />)

    fireEvent.click(screen.getByRole('group', { name: 'Tren Kunjungan Mahasiswa' }))
    let dialog = screen.getByRole('dialog')
    expect(dialog.textContent).toContain('Kamis (340)')
    expect(dialog.textContent).toContain('412 pencarian')
    expect(dialog.querySelector('svg[aria-label="Tren kunjungan mahasiswa"]')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })

    fireEvent.click(screen.getByRole('group', { name: 'Antrean Reservasi Aktif' }))
    dialog = screen.getByRole('dialog')
    expect(dialog.textContent).toContain('Rp 680.000')
    expect(dialog.textContent).toContain('WLK-8821')
    expect(dialog.querySelector('svg[aria-label="Antrean reservasi 7 hari terakhir"]')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })

    fireEvent.click(screen.getByRole('group', { name: 'Aktivitas Terbaru & Validasi Komunitas' }))
    dialog = screen.getByRole('dialog')
    expect(dialog.textContent).toContain('Laporan Hari Ini')
    expect(dialog.textContent).toContain('Tolak Angin')
    fireEvent.keyDown(document, { key: 'Escape' })

    fireEvent.click(screen.getByRole('group', { name: 'Total Item Hampir Habis' }))
    dialog = screen.getByRole('dialog')
    expect(screen.getByRole('heading', { name: 'Peringatan Kebutuhan Stok' })).toBeTruthy()
    expect(dialog.textContent).toContain('Stok Menipis3')
    expect(dialog.textContent).toContain('Stok Habis1')
    expect(dialog.textContent).toContain('Sisa 2 Sachet (Min: 10)')
    expect(dialog.textContent).toContain('Gas Elpiji 3kg Melon')
    expect(dialog.textContent).toContain('Habis • 0 Tabung (Min: 5)')
  })

  it('keeps period and CTA buttons as no-op type="button" controls and avoids real-time claims', () => {
    render(<MerchantDashboard />)

    screen.getAllByRole('button').forEach((button) => {
      expect(button.getAttribute('type')).toBe('button')
    })

    for (const name of ['Bulanan', 'Tahunan', 'Proses Ambil', 'Batalkan', 'Lihat Semua', 'Buat Catatan Kulakan Grosir']) {
      fireEvent.click(screen.getByRole('button', { name }))
      expect(screen.queryByRole('dialog')).toBeNull()
    }

    expect(screen.queryByText(/Update 5 mnt lalu/i)).toBeNull()
    expect(screen.queryByText(/realtime/i)).toBeNull()
    expect(screen.getByText('Data demonstrasi')).toBeTruthy()
  })

  it('meets WCAG AA text token and mobile 44px touch target classes across controls', () => {
    const { container } = render(<MerchantDashboard />)
    expect(container.querySelector('.text-slate-400')).toBeNull()
    expect(screen.getByRole('button', { name: 'Bulanan' }).className).toContain('bg-[#C0392B]')

    for (const label of ['Bulanan', 'Tahunan', 'Proses Ambil', 'Batalkan', 'Lihat Semua', 'Buat Catatan Kulakan Grosir']) {
      expect(screen.getByRole('button', { name: label }).className).toContain('min-h-[44px]')
    }
  })
})
