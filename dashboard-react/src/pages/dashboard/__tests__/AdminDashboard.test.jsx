import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import AdminDashboard from '../AdminDashboard.jsx'

describe('AdminDashboard', () => {
  it('renders the five admin cards in source order with demonstration data', () => {
    render(<AdminDashboard />)
    const cards = screen.getAllByRole('group')

    expect(cards).toHaveLength(5)
    expect(cards.map((card) => card.getAttribute('aria-label'))).toEqual([
      'Ringkasan Sistem WarLok',
      'Tren Aktivitas Platform',
      'Verifikasi Merchant',
      'Aktivitas Terbaru Platform',
      'Laporan Menunggu Tinjauan',
    ])
    expect(cards[0].parentElement.className).toContain('grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5')
    expect(cards.map((card) => Array.from(card.classList).find((name) => name.startsWith('lg:col-span-')))).toEqual([
      'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-7', 'lg:col-span-5',
    ])

    expect(screen.getByText('1.284 Pengguna')).toBeTruthy()
    expect(screen.getByText('+156 Aksi')).toBeTruthy()
    expect(screen.getByText('3.420')).toBeTruthy()
    expect(cards[2].querySelector('.text-4xl')?.textContent).toBe('8')
    expect(screen.getByText('Pendaftaran pengguna baru (12)')).toBeTruthy()
    expect(screen.getByText('Pengajuan toko Sembako Berkah Jaya')).toBeTruthy()
    expect(screen.getByText('Reservasi WLK-8821 dibuat')).toBeTruthy()
    expect(screen.getByText('Ulasan & laporan stok masuk (7)')).toBeTruthy()
    expect(screen.getByText('Stok fiktif Gas LPG 3kg')).toBeTruthy()
    expect(cards[4].querySelector('.text-4xl')?.textContent).toBe('13')
    expect(screen.getByText('Ringkasan statis aktivitas semua role (mode demo)')).toBeTruthy()
    expect(screen.queryByText(/Diperbarui otomatis/i)).toBeNull()
  })

  it('renders the multi-series verification chart, progress bar, avatars, and stagger entrance', () => {
    render(<AdminDashboard />)
    const cards = screen.getAllByRole('group')

    expect(cards[0].querySelectorAll('svg')).toHaveLength(2)
    expect(screen.getByRole('progressbar', { name: 'Rasio toko aktif dan verifikasi' }).getAttribute('aria-valuenow')).toBe('82')
    expect(cards[4].querySelectorAll('[title]')).toHaveLength(3)

    const verifChart = cards[2].querySelector('svg[aria-label="Tren verifikasi merchant 6 bulan terakhir"]')
    expect(verifChart).toBeTruthy()
    expect(verifChart.querySelectorAll('.bar-rect')).toHaveLength(18)
    expect(verifChart.textContent).toContain('Diajukan')
    expect(verifChart.textContent).toContain('Diterima')
    expect(verifChart.textContent).toContain('Ditolak')

    // Card 3 row 4 preserves neutral row background with alert badge
    const activityItems = cards[3].querySelectorAll('li')
    expect(activityItems).toHaveLength(4)
    expect(activityItems[3].className).toContain('bg-slate-50/70')
    expect(activityItems[3].textContent).toContain('Perlu Moderasi')

    cards.forEach((card, index) => {
      expect(card.className).toContain('anim-fade-up')
      expect(card.style.animationDelay).toBe(`${index * 70}ms`)
    })
  })

  it('opens all five admin modals including Card 0 growth chart', () => {
    render(<AdminDashboard />)

    fireEvent.click(screen.getByRole('group', { name: 'Ringkasan Sistem WarLok' }))
    let dialog = screen.getByRole('dialog')
    expect(screen.getByText('ADMIN')).toBeTruthy()
    expect(dialog.textContent).toContain('1.231')
    expect(dialog.querySelector('svg[aria-label="Pertumbuhan pengguna 6 bulan terakhir"]')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })

    fireEvent.click(screen.getByRole('group', { name: 'Tren Aktivitas Platform' }))
    dialog = screen.getByRole('dialog')
    expect(dialog.textContent).toContain('Kamis (820)')
    expect(dialog.querySelector('svg[aria-label="Tren aktivitas platform mingguan"]')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })

    fireEvent.click(screen.getByRole('group', { name: 'Verifikasi Merchant' }))
    dialog = screen.getByRole('dialog')
    expect(dialog.textContent).toContain('Berkah Jaya')
    expect(dialog.querySelector('svg[aria-label="Tren verifikasi merchant 6 bulan terakhir"]')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })

    fireEvent.click(screen.getByRole('group', { name: 'Aktivitas Terbaru Platform' }))
    dialog = screen.getByRole('dialog')
    expect(dialog.textContent).toContain('Aktivitas Hari Ini')
    expect(dialog.textContent).toContain('Sembako Berkah Jaya • 11:45')
    fireEvent.keyDown(document, { key: 'Escape' })

    fireEvent.click(screen.getByRole('group', { name: 'Laporan Menunggu Tinjauan' }))
    dialog = screen.getByRole('dialog')
    expect(screen.getByRole('heading', { name: 'Peringatan & Moderasi' })).toBeTruthy()
    expect(dialog.textContent).toContain('Item Menunggu Tinjauan13')
    expect(dialog.textContent).toContain('Perlu Tinjauan13')
    expect(dialog.textContent).toContain('Selesai Hari Ini2')
    expect(dialog.textContent).toContain('3,2 jam')
    expect(dialog.textContent).toContain('3 toko')
  })

  it('keeps buttons as no-op type="button" controls and avoids live/real-time claims', () => {
    render(<AdminDashboard />)

    screen.getAllByRole('button').forEach((button) => {
      expect(button.getAttribute('type')).toBe('button')
    })

    expect(screen.getAllByRole('button', { name: 'Lihat Semua' })).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Bulanan' }))
    fireEvent.click(screen.getByRole('button', { name: 'Tahunan' }))
    fireEvent.click(screen.getByRole('button', { name: 'Tinjau' }))
    fireEvent.click(screen.getByRole('button', { name: 'Buka Panel Moderasi' }))
    expect(screen.queryByRole('dialog')).toBeNull()

    expect(screen.queryByText('Live')).toBeNull()
    expect(screen.queryByText(/Update 5 mnt lalu/i)).toBeNull()
    expect(screen.getAllByText('Data demonstrasi')).toHaveLength(2)
  })

  it('meets WCAG AA text token and mobile 44px touch target classes across controls', () => {
    const { container } = render(<AdminDashboard />)
    expect(container.querySelector('.text-slate-400')).toBeNull()
    expect(screen.getByRole('button', { name: 'Bulanan' }).className).toContain('bg-[#C0392B]')

    for (const label of ['Bulanan', 'Tahunan', 'Tinjau', 'Buka Panel Moderasi']) {
      expect(screen.getByRole('button', { name: label }).className).toContain('min-h-[44px]')
    }
    screen.getAllByRole('button', { name: 'Lihat Semua' }).forEach((btn) => {
      expect(btn.className).toContain('min-h-[44px]')
    })
  })
})
