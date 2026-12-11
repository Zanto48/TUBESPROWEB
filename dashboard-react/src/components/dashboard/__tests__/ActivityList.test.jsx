// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ActivityList from '../ActivityList.jsx'

describe('ActivityList', () => {
  it('renders the source-style rows as a labelled list with status and value', () => {
    render(
      <ActivityList
        ariaLabel="Aktivitas terbaru"
        items={[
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
            rowTone: 'alert',
            value: 'x1 Tabung',
            valueTone: 'alert',
          },
        ]}
      />,
    )

    expect(screen.getByRole('list', { name: 'Aktivitas terbaru' })).toBeTruthy()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('Indomie Goreng Reguler')).toBeTruthy()
    expect(screen.getByText('Dilaporkan Kosong')).toBeTruthy()
    expect(screen.getByText('x1 Tabung')).toBeTruthy()
  })

  it('renders an honest empty state when no items are provided', () => {
    render(<ActivityList ariaLabel="Aktivitas terbaru" items={[]} />)
    expect(screen.getByText('Belum ada aktivitas untuk ditampilkan.')).toBeTruthy()
    expect(screen.queryByRole('list')).toBeNull()
  })
})
