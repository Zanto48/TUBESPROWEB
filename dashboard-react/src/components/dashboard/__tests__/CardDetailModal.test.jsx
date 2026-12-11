// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import CardDetailModal from '../CardDetailModal.jsx'

describe('CardDetailModal', () => {
  it('renders summary, metrics grid, chart, list, and demo disclaimer', () => {
    const card = {
      title: 'Ringkasan Sistem WarLok',
      modalSubtitle: 'Total Pengguna',
      modalValue: '1.284',
      items: [
        { k: 'Merchant', v: '46' },
        { k: 'Konsumen', v: '1.231' },
      ],
      chart: {
        labels: ['Jun', 'Jul'],
        series: [{ name: 'Pengguna', values: [980, 1284] }],
        height: 160,
      },
      chartLabel: 'Pertumbuhan pengguna',
      chartPeriod: '6 bulan terakhir',
      list: [{ k: 'Berkah Jaya', v: 'Hendra • Menunggu' }],
    }

    render(<CardDetailModal card={card} roleLabel="ADMIN" onClose={vi.fn()} />)

    expect(screen.getByRole('dialog', { name: 'Ringkasan Sistem WarLok' })).toBeTruthy()
    expect(screen.getByText('ADMIN')).toBeTruthy()
    expect(screen.getByText('1.284')).toBeTruthy()
    expect(screen.getByText('1.231')).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Pertumbuhan pengguna' })).toBeTruthy()
    expect(screen.getByText('Tren Data • 6 bulan terakhir')).toBeTruthy()
    expect(screen.getByText('Berkah Jaya')).toBeTruthy()
    expect(screen.getByText('Data demonstrasi WarLok Analitik. Bukan data real-time.')).toBeTruthy()
  })

  it('omits optional sections when items, chart, and list are empty', () => {
    render(
      <CardDetailModal
        card={{ title: 'Ringkasan', modalSubtitle: 'Sub', modalValue: '10', items: [], list: [] }}
        roleLabel="MERCHANT"
        onClose={vi.fn()}
      />,
    )

    expect(screen.getByRole('dialog', { name: 'Ringkasan' })).toBeTruthy()
    expect(screen.queryByText('Detail Riwayat / Daftar')).toBeNull()
    expect(screen.queryByRole('img')).toBeNull()
  })
})
