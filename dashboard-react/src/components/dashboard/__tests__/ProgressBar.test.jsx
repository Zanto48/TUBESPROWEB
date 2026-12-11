// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ProgressBar from '../ProgressBar.jsx'

describe('ProgressBar', () => {
  it('exposes a clamped percentage through accessible progress semantics', () => {
    render(<ProgressBar value={128} label="Capaian omzet" />)

    const bar = screen.getByRole('progressbar', { name: 'Capaian omzet' })
    expect(bar.getAttribute('aria-valuenow')).toBe('100')
    expect(bar.querySelector('.progress-fill').style.width).toBe('100%')
  })

  it('clamps negative and invalid values to zero', () => {
    const { rerender } = render(<ProgressBar value={-4} label="Stok" />)
    const bar = screen.getByRole('progressbar', { name: 'Stok' })
    expect(bar.getAttribute('aria-valuenow')).toBe('0')

    rerender(<ProgressBar value={Number.NaN} label="Stok" />)
    expect(bar.getAttribute('aria-valuenow')).toBe('0')
  })
})
