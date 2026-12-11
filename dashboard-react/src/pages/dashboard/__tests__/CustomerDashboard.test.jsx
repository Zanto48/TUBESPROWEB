import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CustomerDashboard from '../CustomerDashboard.jsx'

describe('CustomerDashboard', () => {
  it('renders the five customer cards in source order with demonstration data', () => {
    render(<CustomerDashboard />)
    const cards = screen.getAllByRole('group')
    expect(cards).toHaveLength(5)
    expect(cards.map((card) => card.getAttribute('aria-label'))).toEqual([
      'Ringkasan Aktivitas Konsumen',
      'Tren Pencarian Barang',
      'Reservasi Saya',
      'Aktivitas & Riwayat Terbaru',
      'Toko & Barang di Sekitarmu',
    ])
    expect(cards[0].parentElement.className).toContain('grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5')
    expect(cards.map((card) => Array.from(card.classList).find((name) => name.startsWith('lg:col-span-')))).toEqual([
      'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-7', 'lg:col-span-5',
    ])
    expect(screen.getByText('18 Reservasi')).toBeTruthy()
    expect(screen.getByText('86')).toBeTruthy()
    expect(screen.getByText('Indomie Goreng Reguler (2 bungkus)')).toBeTruthy()
    expect(screen.getByText('Warung Bu Ani • 250 m')).toBeTruthy()
    expect(cards[4].querySelector('.space-y-2')).toBeTruthy()
    expect(cards[4].querySelectorAll('.space-y-2 > div')).toHaveLength(3)
    expect(cards[4].textContent).not.toContain('128 produk tersedia')
  })

  it('preserves the source SVG and avatar affordances', () => {
    render(<CustomerDashboard />)
    const cards = screen.getAllByRole('group')

    expect(cards[0].querySelectorAll('svg')).toHaveLength(2)
    expect(screen.getByRole('progressbar', { name: 'Capaian aktivitas konsumen' }).getAttribute('aria-valuenow')).toBe('83.3')
    expect(screen.getByText('AKTIF • KELOMPOK 6')).toBeTruthy()
    expect(screen.queryByText(/KELOMPOK 7/i)).toBeNull()
    expect(cards[2].querySelector('button svg')).toBeTruthy()
    expect(cards[3].querySelector('button svg')).toBeTruthy()
    expect(cards[4].querySelector('button svg')).toBeTruthy()
    expect(cards[4].querySelectorAll('[title]')).toHaveLength(3)
  })

  it('opens the summary card with the complete baseline details', () => {
    render(<CustomerDashboard />)
    fireEvent.click(screen.getByRole('group', { name: 'Ringkasan Aktivitas Konsumen' }))

    expect(screen.getByRole('heading', { name: 'Ringkasan Aktivitas Konsumen' })).toBeTruthy()
    expect(screen.getByText('KONSUMEN')).toBeTruthy()
    expect(screen.getByText('18', { exact: true })).toBeTruthy()
    expect(screen.getByText('342', { exact: true })).toBeTruthy()
    expect(screen.getByText('Reservasi Indomie x2')).toBeTruthy()
    expect(screen.getByRole('dialog').textContent.includes('Ulasan Warung Bu Siti')).toBe(true)
    expect(screen.getByText('Data demonstrasi WarLok Analitik. Bukan data real-time.')).toBeTruthy()
  })

  it('opens search trend details with the original chart data and styling', () => {
    render(<CustomerDashboard />)
    fireEvent.click(screen.getByRole('group', { name: 'Tren Pencarian Barang' }))
    const dialog = screen.getByRole('dialog')
    const chart = dialog.querySelector('svg[aria-label="Tren pencarian per hari"]')

    expect(dialog.textContent.includes('Pencarian / Minggu')).toBe(true)
    expect(dialog.textContent.includes('Kamis (19)')).toBe(true)
    expect(dialog.textContent.includes('38 (44%)')).toBe(true)
    expect(chart.getAttribute('viewBox')).toBe('0 0 360 180')
    expect(Array.from(chart.querySelectorAll('.bar-rect'), (bar) => bar.getAttribute('aria-label'))).toEqual([
      'Sen: 9', 'Sel: 13', 'Rab: 7', 'Kam: 19', 'Jum: 15', 'Sab: 13', 'Min: 10',
    ])
    expect(chart.querySelectorAll('.bar-rect[fill="#E74C3C"]').length).toBe(1)
  })

  it('opens activity history details with consistent totals matching breakdown items', () => {
    render(<CustomerDashboard />)
    fireEvent.click(screen.getByRole('group', { name: 'Aktivitas & Riwayat Terbaru' }))
    const dialog = screen.getByRole('dialog')

    expect(dialog.textContent.includes('Aktivitas Terbaru')).toBe(true)
    expect(dialog.textContent.includes('Total8')).toBe(true)
    expect(dialog.textContent.includes('Total24')).toBe(false)
    expect(dialog.textContent.includes('Indomie Goreng')).toBe(true)
    expect(dialog.textContent.includes('Siap Diambil • 10:30')).toBe(true)
    expect(dialog.textContent.includes('Telur Ayam')).toBe(true)
    expect(dialog.textContent.includes('Menunggu Toko • 11:45')).toBe(true)
    expect(dialog.textContent.includes('Bintang 5 • 09:20')).toBe(true)
  })

  it('opens nearby recommendations keeping all listed stores within the 1 km radius', () => {
    render(<CustomerDashboard />)
    fireEvent.click(screen.getByRole('group', { name: 'Toko & Barang di Sekitarmu' }))
    const dialog = screen.getByRole('dialog')

    expect(screen.getByRole('heading', { name: 'Rekomendasi Toko & Barang Terdekat' })).toBeTruthy()
    expect(dialog.textContent.includes('Radius')).toBe(true)
    expect(dialog.textContent.includes('128')).toBe(true)
    expect(dialog.textContent.includes('Rp 18.400')).toBe(true)
    expect(dialog.textContent.includes('Warung Bu Ani')).toBe(true)
    expect(dialog.textContent.includes('Toko Maju')).toBe(true)
    expect(dialog.textContent.includes('Kos Asri')).toBe(false)
    expect(dialog.textContent.includes('1.2 km')).toBe(false)
  })

  it('opens reservation details with the baseline chart, metrics, and list', () => {
    render(<CustomerDashboard />)
    fireEvent.click(screen.getByRole('group', { name: 'Reservasi Saya' }))
    const dialog = screen.getByRole('dialog')

    const chart = dialog.querySelector('svg[aria-label="Reservasi per hari"]')

    expect(dialog.textContent.includes('Reservasi Aktif')).toBe(true)
    expect(dialog.textContent.includes('Rp 45.700')).toBe(true)
    expect(dialog.textContent.includes('WLK-7702')).toBe(true)
    expect(dialog.textContent.includes('Bu Siti • Indomie x2 • Rp 6.200 • 12:15')).toBe(true)
    expect(chart.getAttribute('viewBox')).toBe('0 0 360 112')
    expect(chart.querySelectorAll('.bar-rect[fill="#E74C3C"]').length).toBe(1)
  })

  it('leaves the period and CTA buttons as no-ops', () => {
    render(<CustomerDashboard />)
    const monthly = screen.getByRole('button', { name: 'Bulanan' })
    const yearly = screen.getByRole('button', { name: 'Tahunan' })
    const originalMonthlyClass = monthly.className
    const originalYearlyClass = yearly.className

    for (const name of ['Tahunan', 'Lihat Reservasi', 'Batalkan', 'Lihat Semua', 'Buka Showcase & Radius']) {
      fireEvent.click(screen.getByRole('button', { name }))
      expect(screen.queryByRole('dialog')).toBeFalsy()
    }

    expect(monthly.className).toBe(originalMonthlyClass)
    expect(yearly.className).toBe(originalYearlyClass)
  })

  it('opens with Space and closes with the close button or backdrop', () => {
    render(<CustomerDashboard />)
    const card = screen.getByRole('group', { name: 'Reservasi Saya' })
    card.focus()
    fireEvent.keyDown(card, { key: ' ' })
    expect(screen.getByRole('dialog')).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: 'Tutup Detail' }))
    expect(screen.queryByRole('dialog')).toBeFalsy()

    fireEvent.click(card)
    expect(screen.getByRole('dialog')).toBeTruthy()
    fireEvent.click(document.querySelector('.modal-backdrop'))
    expect(screen.queryByRole('dialog')).toBeFalsy()
  })

  it('opens card details by keyboard and closes with Escape', () => {
    render(<CustomerDashboard />)
    const card = screen.getByRole('group', { name: 'Reservasi Saya' })
    card.focus()
    fireEvent.keyDown(card, { key: 'Enter' })
    expect(screen.getByRole('dialog')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).toBeFalsy()
  })

  it('preserves baseline badge styling, button semantics, stagger animation, and avoids real-time claims', () => {
    render(<CustomerDashboard />)
    const cards = screen.getAllByRole('group')
    const pinBadge = cards[4].querySelector('.rounded-full.bg-\\[\\#FDEAEA\\]')

    expect(pinBadge?.textContent).toBe('📍')
    cards.forEach((card, index) => {
      expect(card.className).toContain('anim-fade-up')
      expect(card.style.animationDelay).toBe(`${index * 70}ms`)
    })

    screen.getAllByRole('button').forEach((button) => {
      expect(button.getAttribute('type')).toBe('button')
    })

    expect(screen.queryByText(/Update 5 mnt lalu/i)).toBeNull()
    expect(screen.getByText('Data demonstrasi')).toBeTruthy()
  })

  it('meets WCAG AA text token and mobile 44px touch target classes across controls', () => {
    const { container } = render(<CustomerDashboard />)
    expect(container.querySelector('.text-slate-400')).toBeNull()
    expect(screen.getByRole('button', { name: 'Bulanan' }).className).toContain('bg-[#C0392B]')

    for (const label of ['Bulanan', 'Tahunan', 'Lihat Reservasi', 'Batalkan', 'Lihat Semua', 'Buka Showcase & Radius']) {
      expect(screen.getByRole('button', { name: label }).className).toContain('min-h-[44px]')
    }
  })
})
