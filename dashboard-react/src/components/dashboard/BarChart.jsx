import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

function computeTooltipPosition(bounds) {
  const rawLeft = bounds.left + bounds.width / 2
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 0
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 0
  const edgePad = 80
  let left = rawLeft
  if (viewportWidth > edgePad * 2) {
    left = Math.min(Math.max(rawLeft, edgePad), viewportWidth - edgePad)
  } else if (viewportWidth > 16) {
    left = viewportWidth / 2
  }

  const preferredTop = bounds.top - 28
  const rawTop = preferredTop < 8 ? bounds.bottom + 8 : preferredTop
  const top = viewportHeight > 44 ? Math.min(Math.max(rawTop, 8), viewportHeight - 36) : Math.max(8, rawTop)

  return { left, top }
}

function niceMax(value) {
  if (value <= 5) return 5
  const step = value <= 50 ? 5 : value <= 500 ? 50 : value <= 5000 ? 500 : 1000
  return Math.ceil(value / step) * step
}

function formatAxisValue(value) {
  return value >= 1000
    ? `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`
    : String(value)
}

export default function BarChart({ config, ariaLabel }) {
  const [tooltip, setTooltip] = useState(null)
  const activeTargetRef = useRef(null)
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const labels = config?.labels ?? []
  const series = config?.series ?? []
  const height = config?.height ?? 180
  const width = 360
  const padLeft = 30
  const padRight = 6
  const padTop = series.length > 1 ? 34 : 16
  const padBottom = 22
  const plotWidth = width - padLeft - padRight
  const plotHeight = height - padTop - padBottom
  const values = series.flatMap((item) => item.values ?? [])
  const max = niceMax(Math.max(1, ...values))
  const groupWidth = labels.length ? plotWidth / labels.length : 0
  const barWidth = series.length ? (groupWidth * 0.62) / series.length : 0
  const tooltipId = `chart-tip-${reactId}`
  const patternId = `chart-stripe-${reactId}`

  function hideTooltip() {
    activeTargetRef.current = null
    setTooltip(null)
  }

  function showTooltip(event, text) {
    activeTargetRef.current = event.currentTarget
    setTooltip({
      text,
      ...computeTooltipPosition(event.currentTarget.getBoundingClientRect()),
    })
  }

  const isTooltipActive = Boolean(tooltip)
  useEffect(() => {
    if (!isTooltipActive) return undefined

    function syncPosition() {
      const target = activeTargetRef.current
      if (!target || !target.isConnected) {
        hideTooltip()
        return
      }
      const bounds = target.getBoundingClientRect()
      const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 0
      if (viewportHeight > 0 && (bounds.bottom < 0 || bounds.top > viewportHeight)) {
        hideTooltip()
        return
      }
      const next = computeTooltipPosition(bounds)
      setTooltip((prev) => {
        if (!prev || (prev.left === next.left && prev.top === next.top)) return prev
        return { ...prev, ...next }
      })
    }

    window.addEventListener('scroll', syncPosition, true)
    window.addEventListener('resize', syncPosition)
    return () => {
      window.removeEventListener('scroll', syncPosition, true)
      window.removeEventListener('resize', syncPosition)
    }
  }, [isTooltipActive])

  const bars = labels.flatMap((label, labelIndex) => {
    const groupX = padLeft + groupWidth * labelIndex
    return series.map((item, seriesIndex) => {
      const value = item.values?.[labelIndex] ?? 0
      const barHeight = (value / max) * plotHeight
      const x = groupX + (groupWidth - barWidth * series.length) / 2 + barWidth * seriesIndex
      const y = padTop + plotHeight - barHeight
      const peak = series.length === 1 && value === Math.max(...(item.values ?? [0]))
      const fill = peak ? '#E74C3C' : item.color || `url(#${patternId})`
      const formattedValue = config.format ? config.format(value) : String(value)
      const tip = `${label}${series.length > 1 ? ` • ${item.name}` : ''}: ${formattedValue}`
      const barIndex = labelIndex * series.length + seriesIndex

      return (
        <rect
          key={`${label}-${item.name}-${seriesIndex}`}
          aria-describedby={tooltip?.text === tip ? tooltipId : undefined}
          aria-label={tip}
          className="bar-rect anim-bar-rise"
          data-tip={tip}
          fill={fill}
          height={Math.max(barHeight, 0)}
          onBlur={hideTooltip}
          onFocus={(event) => showTooltip(event, tip)}
          onMouseEnter={(event) => showTooltip(event, tip)}
          onMouseLeave={hideTooltip}
          rx="3"
          role="graphics-symbol"
          tabIndex={0}
          style={{ animationDelay: `${barIndex * 40}ms` }}
          width={Math.max(barWidth - 2, 2)}
          x={x}
          y={y}
        >
          <title>{tip}</title>
        </rect>
      )
    })
  })

  let legendX = padLeft

  return (
    <div className="relative h-full w-full">
      <svg
        aria-label={ariaLabel}
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        viewBox={`0 0 ${width} ${height}`}
      >
        <defs>
          <pattern
            height="6"
            id={patternId}
            patternTransform="rotate(45)"
            patternUnits="userSpaceOnUse"
            width="6"
          >
            <rect fill="#F1F5F9" height="6" width="6" />
            <line stroke="#E2E8F0" strokeWidth="3" x1="0" x2="0" y1="0" y2="6" />
          </pattern>
        </defs>

        {Array.from({ length: 5 }, (_, index) => {
          const y = padTop + plotHeight * (index / 4)
          const axisValue = Math.round(max * (1 - index / 4))
          return (
            <g key={`grid-${index}`}>
              <line
                stroke="#F1F5F9"
                strokeWidth="1"
                x1={padLeft}
                x2={width - padRight}
                y1={y}
                y2={y}
              />
              <text
                fill="#64748B"
                fontSize="8"
                textAnchor="end"
                x={padLeft - 4}
                y={y + 3}
              >
                {formatAxisValue(axisValue)}
              </text>
            </g>
          )
        })}

        {series.length > 1 &&
          series.map((item, index) => {
            const x = legendX
            legendX += 14 + item.name.length * 5.4 + 10
            return (
              <g key={`legend-${item.name}`}>
                <rect fill={item.color || '#2C3E50'} height="8" rx="2" width="8" x={x} y="8" />
                <text fill="#2C3E50" fontSize="9" fontWeight="600" x={x + 12} y="15">
                  {item.name}
                </text>
              </g>
            )
          })}

        {labels.map((label, index) => (
          <text
            fill="#64748B"
            fontSize="8.5"
            key={`label-${label}-${index}`}
            textAnchor="middle"
            x={padLeft + groupWidth * index + groupWidth / 2}
            y={height - 5}
          >
            {label}
          </text>
        ))}
        {bars}

        {series.length === 1 && labels.length <= 8 &&
          labels.map((label, labelIndex) => {
            const value = series[0].values?.[labelIndex] ?? 0
            if (value <= 0) return null
            const barHeight = (value / max) * plotHeight
            const x = padLeft + groupWidth * labelIndex + (groupWidth - barWidth) / 2
            const y = padTop + plotHeight - barHeight
            return (
              <text
                fill="#2C3E50"
                fontSize="7.5"
                fontWeight="700"
                key={`value-${label}-${labelIndex}`}
                textAnchor="middle"
                x={x + barWidth / 2 - 1}
                y={y - 3}
              >
                {config.valueFormat ? config.valueFormat(value) : value}
              </text>
            )
          })}
      </svg>

      {tooltip && typeof document !== 'undefined' &&
        createPortal(
          <div
            className="chart-tip"
            id={tooltipId}
            role="tooltip"
            style={{ left: `${tooltip.left}px`, top: `${tooltip.top}px` }}
          >
            {tooltip.text}
          </div>,
          document.body,
        )}
    </div>
  )
}
