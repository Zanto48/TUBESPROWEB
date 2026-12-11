// @vitest-environment jsdom
import { useState } from 'react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import DashboardDialog from '../DashboardDialog.jsx'

describe('DashboardDialog', () => {
  it('provides a labelled modal, focuses its close control, and closes on Escape', () => {
    const onClose = vi.fn()
    render(
      <DashboardDialog
        open
        onClose={onClose}
        subtitle="Informasi lengkap performa WarLok"
        title="Detail Dashboard"
      >
        <p>Data demonstrasi.</p>
      </DashboardDialog>,
    )

    const dialog = screen.getByRole('dialog', { name: 'Detail Dashboard' })
    const closeButton = screen.getByRole('button', { name: 'Tutup detail' })
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(document.activeElement).toBe(closeButton)

    fireEvent.keyDown(closeButton, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('moves focus into the dialog when opening from the closed state', async () => {
    function DialogHarness() {
      const [open, setOpen] = useState(false)
      return (
        <>
          <button onClick={() => setOpen(true)} type="button">Buka detail</button>
          <DashboardDialog open={open} onClose={() => setOpen(false)} title="Detail Dashboard">
            <p>Data demonstrasi.</p>
          </DashboardDialog>
        </>
      )
    }

    const user = userEvent.setup()
    render(<DialogHarness />)
    await user.click(screen.getByRole('button', { name: 'Buka detail' }))
    const closeButton = await screen.findByRole('button', { name: 'Tutup detail' })

    await waitFor(() => expect(document.activeElement).toBe(closeButton))
  })

  it('closes from the backdrop but not from inside the panel', () => {
    const onClose = vi.fn()
    const { baseElement } = render(
      <DashboardDialog open onClose={onClose} title="Detail Dashboard">
        <p>Konten detail</p>
      </DashboardDialog>,
    )

    fireEvent.click(screen.getByText('Konten detail'))
    expect(onClose).not.toHaveBeenCalled()

    fireEvent.click(baseElement.querySelector('.modal-backdrop'))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('traps Tab back into the dialog if focus is outside the panel', () => {
    render(
      <>
        <button type="button">Outside control</button>
        <DashboardDialog open onClose={() => {}} title="Detail Dashboard">
          <p>Konten detail</p>
        </DashboardDialog>
      </>,
    )

    const outside = screen.getByRole('button', { name: 'Outside control' })
    const first = screen.getByRole('button', { name: 'Tutup detail' })
    const last = screen.getByRole('button', { name: 'Tutup Detail' })

    outside.focus()
    const forward = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true })
    outside.dispatchEvent(forward)
    expect(forward.defaultPrevented).toBe(true)
    expect(document.activeElement).toBe(first)

    outside.focus()
    const backward = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true })
    outside.dispatchEvent(backward)
    expect(backward.defaultPrevented).toBe(true)
    expect(document.activeElement).toBe(last)
  })

  it('keeps keyboard focus within the open dialog', () => {
    render(
      <DashboardDialog open onClose={() => {}} title="Detail Dashboard">
        <p>Konten detail</p>
      </DashboardDialog>,
    )

    const first = screen.getByRole('button', { name: 'Tutup detail' })
    const last = screen.getByRole('button', { name: 'Tutup Detail' })
    last.focus()
    fireEvent.keyDown(last, { key: 'Tab' })
    expect(document.activeElement).toBe(first)
  })

  it('portals directly into document.body outside animated ancestors', () => {
    const { container } = render(
      <div className="role-transition-in">
        <DashboardDialog open onClose={() => {}} title="Detail Dashboard">
          <p>Konten detail</p>
        </DashboardDialog>
      </div>,
    )

    const modalRoot = document.getElementById('cardModal')
    expect(modalRoot).toBeTruthy()
    expect(modalRoot.parentElement).toBe(document.body)
    expect(container.contains(modalRoot)).toBe(false)
  })

  it('locks body scroll while open and restores focus and overflow on close', async () => {
    function RestoreHarness() {
      const [open, setOpen] = useState(false)
      return (
        <>
          <button onClick={() => setOpen(true)} type="button">Buka detail</button>
          <DashboardDialog open={open} onClose={() => setOpen(false)} title="Detail Dashboard">
            <p>Konten detail</p>
          </DashboardDialog>
        </>
      )
    }

    const user = userEvent.setup()
    render(<RestoreHarness />)
    const trigger = screen.getByRole('button', { name: 'Buka detail' })

    await user.click(trigger)
    expect(document.body.style.overflow).toBe('hidden')

    await user.keyboard('{Escape}')
    await waitFor(() => expect(document.body.style.overflow).toBe(''))
    expect(document.activeElement).toBe(trigger)
  })

  it('provides mobile >= 44px touch target classes on modal close controls', () => {
    render(
      <DashboardDialog open onClose={() => {}} title="Detail Dashboard">
        <p>Konten detail</p>
      </DashboardDialog>,
    )

    const iconClose = screen.getByRole('button', { name: 'Tutup detail' })
    const footerClose = screen.getByRole('button', { name: 'Tutup Detail' })
    expect(iconClose.className).toContain('h-11')
    expect(iconClose.className).toContain('w-11')
    expect(iconClose.className).toContain('shrink-0')
    expect(footerClose.className).toContain('min-h-[44px]')
  })
})
