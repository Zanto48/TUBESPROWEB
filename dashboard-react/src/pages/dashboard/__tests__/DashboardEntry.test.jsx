import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import DashboardEntry from '../DashboardEntry.jsx'

describe('DashboardEntry', () => {
  afterEach(() => {
    window.history.replaceState({}, '', '/')
    window.localStorage?.clear()
  })

  it('defaults to Merchant, displays non-auth demo notice, and updates document.title', () => {
    render(<DashboardEntry />)

    expect(screen.getByText('Pratinjau Demo Role · Bukan Otorisasi · Data Demonstrasi')).toBeTruthy()
    expect(screen.getByRole('tab', { name: 'Merchant' }).getAttribute('aria-selected')).toBe('true')
    expect(screen.getByRole('group', { name: 'Target Penjualan Bulan Ini' })).toBeTruthy()
    expect(document.title).toBe('WarLok - Dasbor Pemilik Warung Barokah')
  })

  it('switches cleanly between Merchant, Konsumen, and Admin without state leakage', () => {
    render(<DashboardEntry />)

    // Open a modal in Merchant
    fireEvent.click(screen.getByRole('group', { name: 'Target Penjualan Bulan Ini' }))
    expect(screen.getByRole('dialog', { name: 'Ringkasan Aktivitas Merchant' })).toBeTruthy()

    // Switch to Konsumen — prior modal must not leak
    fireEvent.click(screen.getByRole('tab', { name: 'Konsumen' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('tab', { name: 'Konsumen' }).getAttribute('aria-selected')).toBe('true')
    expect(screen.getByRole('group', { name: 'Ringkasan Aktivitas Konsumen' })).toBeTruthy()
    expect(document.title).toBe('WarLok - Ringkasan Aktivitas Konsumen')

    // Switch to Admin
    fireEvent.click(screen.getByRole('tab', { name: 'Admin' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('tab', { name: 'Admin' }).getAttribute('aria-selected')).toBe('true')
    expect(screen.getByRole('group', { name: 'Ringkasan Sistem WarLok' })).toBeTruthy()
    expect(document.title).toBe('WarLok - Ringkasan Sistem WarLok')

    // Switch back to Merchant
    fireEvent.click(screen.getByRole('tab', { name: 'Merchant' }))
    expect(screen.getByRole('group', { name: 'Target Penjualan Bulan Ini' })).toBeTruthy()
    expect(document.title).toBe('WarLok - Dasbor Pemilik Warung Barokah')
  })

  it('does not elevate role from URL query parameters or localStorage', () => {
    window.history.replaceState({}, '', '/?role=admin')
    window.localStorage?.setItem('role', 'admin')

    render(<DashboardEntry />)
    expect(screen.getByRole('tab', { name: 'Merchant' }).getAttribute('aria-selected')).toBe('true')
    expect(screen.queryByRole('group', { name: 'Ringkasan Sistem WarLok' })).toBeNull()
  })
})
