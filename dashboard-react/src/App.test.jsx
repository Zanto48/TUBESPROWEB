import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App.jsx'

beforeEach(() => {
  window.history.replaceState({}, '', '/')
})

describe('App dashboard routes', () => {
  it('renders integrated DashboardEntry at root route', () => {
    render(<App />)

    expect(screen.getByRole('tablist', { name: 'Pilih peran pratinjau dashboard' })).toBeTruthy()
    expect(screen.getAllByRole('group')).toHaveLength(5)
    expect(screen.getByRole('group', { name: 'Target Penjualan Bulan Ini' })).toBeTruthy()
    expect(screen.getByRole('main').className).toContain('flex-1 w-full flex flex-col gap-5')
  })

  it('renders the five-card Customer preview route directly in development', () => {
    window.history.replaceState({}, '', '/__dashboard/customer')
    render(<App />)

    expect(screen.getAllByRole('group')).toHaveLength(5)
    expect(screen.getByRole('group', { name: 'Ringkasan Aktivitas Konsumen' })).toBeTruthy()
    expect(screen.getByRole('main').className).toContain('flex-1 w-full flex flex-col gap-5')
  })

  it('renders the five-card Merchant and Admin preview routes directly in development', () => {
    window.history.replaceState({}, '', '/__dashboard/merchant')
    const { unmount } = render(<App />)
    expect(screen.getAllByRole('group')).toHaveLength(5)
    expect(screen.getByRole('group', { name: 'Target Penjualan Bulan Ini' })).toBeTruthy()
    unmount()

    window.history.replaceState({}, '', '/__dashboard/admin')
    render(<App />)
    expect(screen.getAllByRole('group')).toHaveLength(5)
    expect(screen.getByRole('group', { name: 'Ringkasan Sistem WarLok' })).toBeTruthy()
  })
})
