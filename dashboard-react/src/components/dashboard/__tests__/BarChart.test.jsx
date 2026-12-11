// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BarChart from '../BarChart.jsx'

const chart = {
  labels: ['Sen', 'Sel'],
  series: [{ name: 'Pengunjung', values: [1, 5] }],
  height: 100,
}

describe('BarChart', () => {
  it('renders the source chart structure and highlights the peak bar', () => {
    const { container } = render(
      <BarChart ariaLabel="Tren kunjungan" config={chart} />,
    )

    const svg = screen.getByRole('img', { name: 'Tren kunjungan' })
    const bars = container.querySelectorAll('rect.bar-rect')
    expect(svg.querySelectorAll('line[stroke="#F1F5F9"]').length).toBe(5)
    expect(bars).toHaveLength(2)
    expect(bars[1].getAttribute('fill')).toBe('#E74C3C')
    const axisLabels = Array.from(svg.querySelectorAll('text'))
    expect(axisLabels.length).toBeGreaterThan(0)
    expect(axisLabels.every((el) => el.getAttribute('fill') !== '#94A3B8')).toBe(true)
    expect(svg.querySelector('text[fill="#64748B"]')).toBeTruthy()
    expect(svg.textContent).toContain('Sen')
    expect(svg.textContent).toContain('Sel')
  })

  it('shows the same data tooltip on pointer hover and keyboard focus', () => {
    const { container } = render(
      <BarChart ariaLabel="Tren kunjungan" config={chart} />,
    )

    const peak = container.querySelectorAll('rect.bar-rect')[1]
    fireEvent.mouseEnter(peak)
    expect(screen.getByRole('tooltip').textContent).toBe('Sel: 5')

    fireEvent.mouseLeave(peak)
    expect(screen.queryByRole('tooltip')).toBeNull()

    fireEvent.focus(peak)
    expect(screen.getByRole('tooltip').textContent).toBe('Sel: 5')
  })

  it('portals the tooltip into document.body outside animated card ancestors', () => {
    const { container } = render(
      <div className="card-bubble anim-fade-up">
        <BarChart ariaLabel="Tren kunjungan" config={chart} />
      </div>,
    )

    const peak = container.querySelectorAll('rect.bar-rect')[1]
    fireEvent.mouseEnter(peak)
    const tip = screen.getByRole('tooltip')
    expect(tip.parentElement).toBe(document.body)
    expect(container.contains(tip)).toBe(false)
  })

  it('clamps tooltip coordinates within a narrow mobile viewport', () => {
    const prevW = window.innerWidth
    const prevH = window.innerHeight
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 320 })
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 844 })

    try {
      const { container } = render(<BarChart ariaLabel="Tren kunjungan" config={chart} />)
      const bars = container.querySelectorAll('rect.bar-rect')

      bars[0].getBoundingClientRect = () => ({
        left: 4,
        right: 20,
        top: 12,
        bottom: 100,
        width: 16,
        height: 88,
      })
      fireEvent.focus(bars[0])
      const leftTip = screen.getByRole('tooltip')
      expect(Number.parseFloat(leftTip.style.left)).toBeGreaterThanOrEqual(80)
      expect(Number.parseFloat(leftTip.style.top)).toBeGreaterThanOrEqual(8)

      bars[1].getBoundingClientRect = () => ({
        left: 300,
        right: 316,
        top: 200,
        bottom: 300,
        width: 16,
        height: 100,
      })
      fireEvent.focus(bars[1])
      const rightTip = screen.getByRole('tooltip')
      expect(Number.parseFloat(rightTip.style.left)).toBeLessThanOrEqual(240)
      expect(rightTip.style.top).toBe('172px')
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: prevW })
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: prevH })
    }
  })

  it('re-syncs tooltip position on scroll and hides when the bar scrolls out of view', () => {
    const prevH = window.innerHeight
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 })

    try {
      const { container } = render(<BarChart ariaLabel="Tren kunjungan" config={chart} />)
      const bar = container.querySelectorAll('rect.bar-rect')[0]
      let currentRect = { left: 100, right: 120, top: 300, bottom: 400, width: 20, height: 100 }
      bar.getBoundingClientRect = () => currentRect

      fireEvent.focus(bar)
      expect(screen.getByRole('tooltip').style.top).toBe('272px')

      currentRect = { left: 100, right: 120, top: 180, bottom: 280, width: 20, height: 100 }
      fireEvent.scroll(window)
      expect(screen.getByRole('tooltip').style.top).toBe('152px')

      currentRect = { left: 100, right: 120, top: -50, bottom: -10, width: 20, height: 40 }
      fireEvent.scroll(window)
      expect(screen.queryByRole('tooltip')).toBeNull()
    } finally {
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: prevH })
    }
  })
})
