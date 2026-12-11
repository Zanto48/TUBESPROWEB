// @vitest-environment jsdom
import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AnimatedValue from '../AnimatedValue.jsx'

function setMatchMedia(matches) {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: vi.fn().mockImplementation(() => ({
      matches,
      addEventListener: () => {},
      removeEventListener: () => {},
    })),
  })
}

describe('AnimatedValue', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    delete window.matchMedia
  })

  it('renders the target value on initial paint and animates via requestAnimationFrame to target', () => {
    const callbacks = []
    let nextId = 1
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      callbacks.push(cb)
      return nextId++
    })
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {})
    setMatchMedia(false)

    render(
      <div>
        <span data-testid="currency"><AnimatedValue value="+Rp 450.000" /></span>
        <span data-testid="count"><AnimatedValue value="18 Reservasi" /></span>
        <span data-testid="thousands"><AnimatedValue value="1.284 Pengguna" /></span>
        <span data-testid="decimal"><AnimatedValue value="+12.8%" /></span>
      </div>,
    )

    // Initial synchronous paint preserves target strings
    expect(screen.getByTestId('currency').textContent).toBe('+Rp 450.000')
    expect(screen.getByTestId('count').textContent).toBe('18 Reservasi')
    expect(screen.getByTestId('thousands').textContent).toBe('1.284 Pengguna')
    expect(screen.getByTestId('decimal').textContent).toBe('+12.8%')

    // First rAF frame resets to 0 and schedules step
    act(() => {
      const firstBatch = callbacks.splice(0, callbacks.length)
      firstBatch.forEach((cb) => cb(0))
    })
    expect(screen.getByTestId('currency').textContent).toBe('+Rp 0')
    expect(screen.getByTestId('count').textContent).toBe('0 Reservasi')

    // Final frame reaches exact target
    act(() => {
      const finalBatch = callbacks.splice(0, callbacks.length)
      finalBatch.forEach((cb) => cb(650))
    })
    expect(screen.getByTestId('currency').textContent).toBe('+Rp 450.000')
    expect(screen.getByTestId('count').textContent).toBe('18 Reservasi')
    expect(screen.getByTestId('thousands').textContent).toBe('1.284 Pengguna')
    expect(screen.getByTestId('decimal').textContent).toBe('+12.8%')
  })

  it('skips animation frames when prefers-reduced-motion is enabled', () => {
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame')
    setMatchMedia(true)

    render(<span data-testid="reduced"><AnimatedValue value="3.420" /></span>)
    expect(screen.getByTestId('reduced').textContent).toBe('3.420')
    expect(rafSpy).not.toHaveBeenCalled()
  })

  it('cancels the pending animation frame on unmount', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(42)
    const cancelSpy = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {})
    setMatchMedia(false)

    const { unmount } = render(<AnimatedValue value="45" />)
    unmount()
    expect(cancelSpy).toHaveBeenCalledWith(42)
  })
})
