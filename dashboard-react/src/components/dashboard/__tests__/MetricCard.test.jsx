// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import MetricCard from '../MetricCard.jsx'

describe('MetricCard', () => {
  it('preserves the digital card content, progress, icon slot, and footer', () => {
    render(
      <MetricCard
        eyebrow="Digital Merchant Card"
        footerLeft="AKTIF • WARUNG BAROKAH"
        footerRight="ID: WLK-8821"
        metricLabel="Capaian Omzet Digital"
        progress={64.25}
        progressLabel="Target penjualan bulan ini"
        summary="Target: Rp 20.000.000 (64.25%)"
        title="WarLok Digital"
        value="Rp 12.850.000"
      >
        <svg aria-label="Ikon merchant" role="img" />
      </MetricCard>,
    )

    expect(screen.getByText('Digital Merchant Card')).toBeTruthy()
    expect(screen.getByText('WarLok Digital')).toBeTruthy()
    expect(screen.getByText('Rp 12.850.000')).toBeTruthy()
    expect(screen.getByText('AKTIF • WARUNG BAROKAH')).toBeTruthy()
    expect(screen.getByRole('img', { name: 'Ikon merchant' })).toBeTruthy()
    expect(screen.getByRole('progressbar', { name: 'Target penjualan bulan ini' }).getAttribute('aria-valuenow')).toBe('64.25')
  })
})
