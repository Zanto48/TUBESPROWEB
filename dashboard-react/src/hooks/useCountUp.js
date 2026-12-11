import { useEffect, useState } from 'react'

export function parseCountText(text) {
  if (typeof text !== 'string') return null
  const match = text.match(/^(\D*)([\d.,]+)(.*)$/s)
  if (!match) return null

  const prefix = match[1]
  const numStr = match[2]
  const suffix = match[3]

  let decimals = 0
  let decimalSep = '.'
  let target = 0

  if (numStr.includes(',') && numStr.includes('.')) {
    decimals = (numStr.split(',')[1] || '').length
    decimalSep = ','
    target = Number(numStr.replace(/\./g, '').replace(',', '.'))
  } else if (numStr.includes(',')) {
    decimals = (numStr.split(',')[1] || '').length
    decimalSep = ','
    target = Number(numStr.replace(',', '.'))
  } else {
    const parts = numStr.split('.')
    if (parts.length > 2) {
      decimals = 0
      target = Number(parts.join(''))
    } else if (parts.length === 2) {
      const dec = parts[1]
      if (dec.length === 3 && parts[0].length > 0) {
        decimals = 0
        target = Number(parts.join(''))
      } else {
        decimals = dec.length
        target = Number(numStr)
      }
    } else {
      decimals = 0
      target = Number(numStr)
    }
  }

  if (!Number.isFinite(target)) return null
  return { prefix, suffix, target, decimals, decimalSep }
}

function formatCountValue(parsed, current) {
  if (parsed.decimals > 0) {
    const formatted = current.toFixed(parsed.decimals)
    return `${parsed.prefix}${parsed.decimalSep === ',' ? formatted.replace('.', ',') : formatted}${parsed.suffix}`
  }
  return `${parsed.prefix}${Math.round(current).toLocaleString('id-ID')}${parsed.suffix}`
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export default function useCountUp(value, duration = 650) {
  const targetText = value == null ? '' : String(value)
  const [display, setDisplay] = useState(targetText)

  useEffect(() => {
    setDisplay(targetText)

    const parsed = parseCountText(targetText)
    if (!parsed || prefersReducedMotion() || typeof window.requestAnimationFrame !== 'function') {
      return undefined
    }

    let frameId = 0
    let start = null

    function step(now) {
      if (start === null) {
        start = now
        setDisplay(formatCountValue(parsed, 0))
        frameId = window.requestAnimationFrame(step)
        return
      }

      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(formatCountValue(parsed, parsed.target * eased))

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step)
      }
    }

    // Start on the first animation frame so initial paint keeps the target text.
    frameId = window.requestAnimationFrame(step)

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [targetText, duration])

  return display
}
