// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import DashboardCard from '../DashboardCard.jsx'

describe('DashboardCard', () => {
  it('opens from the card surface by click or keyboard, but not from nested controls', async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()

    render(
      <DashboardCard label="Ringkasan omzet" onOpen={onOpen}>
        <h2>Target Penjualan Bulan Ini</h2>
        <button type="button">Proses Ambil</button>
      </DashboardCard>,
    )

    const card = screen.getByRole('group', { name: 'Ringkasan omzet' })
    await user.click(card)
    expect(onOpen).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: 'Proses Ambil' }))
    expect(onOpen).toHaveBeenCalledTimes(1)

    card.focus()
    fireEvent.keyDown(card, { key: 'Enter' })
    fireEvent.keyDown(card, { key: ' ' })
    expect(onOpen).toHaveBeenCalledTimes(3)
  })
})
