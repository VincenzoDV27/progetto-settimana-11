import type { CSSProperties } from 'react'

interface SliderProps {
  label: string
  value: number
  max: number
  step: number
  valueText?: string
  disabled?: boolean
  className?: string
  onChange: (value: number) => void
}

function Slider({ label, value, max, step, valueText, disabled, className = '', onChange }: SliderProps) {
  // la parte già riempita viene colorata dal CSS
  const filled = { '--filled': `${(value / max) * 100}%` } as CSSProperties

  return (
    <input
      type="range"
      className={`app-slider ${className}`}
      style={filled}
      aria-label={label}
      aria-valuetext={valueText}
      min={0}
      max={max}
      step={step}
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(Number(event.target.value))}
    />
  )
}

export default Slider
