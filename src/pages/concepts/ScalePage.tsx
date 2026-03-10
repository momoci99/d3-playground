import { useState } from 'react'
import * as d3 from 'd3'
import ChartContainer from '../../components/shared/ChartContainer'
import { CHART_COLORS, LABEL_COLOR } from '../../constants/colors'

const CATEGORIES = ['A', 'B', 'C', 'D', 'E'] as const

/** Map a 0-100 input value to a category index. */
function inputToCategory(input: number): number {
  return Math.min(Math.floor(input / 20), CATEGORIES.length - 1)
}

/* ------------------------------------------------------------------ */
/*  Continuous scale row (Linear / Log / Sqrt)                        */
/* ------------------------------------------------------------------ */
interface ContinuousRowProps {
  label: string
  scale: d3.ScaleContinuousNumeric<number, number>
  inputValue: number
  y: number
  trackWidth: number
}

function ContinuousRow({ label, scale, inputValue, y, trackWidth }: ContinuousRowProps) {
  const mapped = scale(inputValue)
  const outputValue = mapped.toFixed(1)

  return (
    <g>
      {/* Label — right-aligned before the track */}
      <text x={-14} y={y + 5} fill={LABEL_COLOR} fontSize={13} fontWeight={600} textAnchor="end">
        {label}
      </text>

      {/* Track background */}
      <rect x={0} y={y - 4} width={trackWidth} height={8} rx={4} fill="#374151" />

      {/* Vertical line at marker position */}
      <line x1={mapped} y1={y - 10} x2={mapped} y2={y + 10} stroke="#60a5fa" strokeWidth={1.5} opacity={0.6} />

      {/* Circle marker */}
      <circle cx={mapped} cy={y} r={6} fill="#60a5fa" stroke="#fff" strokeWidth={1.5} />

      {/* Output value */}
      <text x={trackWidth + 14} y={y + 5} fill={LABEL_COLOR} fontSize={12} fontFamily="monospace">
        {outputValue}
      </text>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Band scale row                                                     */
/* ------------------------------------------------------------------ */
interface BandRowProps {
  inputValue: number
  y: number
  trackWidth: number
}

function BandRow({ inputValue, y, trackWidth }: BandRowProps) {
  const bandScale = d3.scaleBand<string>().domain([...CATEGORIES]).range([0, trackWidth]).padding(0.15)
  const activeIndex = inputToCategory(inputValue)
  const activeBand = CATEGORIES[activeIndex]
  const bandW = bandScale.bandwidth()

  return (
    <g>
      {/* Label */}
      <text x={-14} y={y + 18} fill={LABEL_COLOR} fontSize={13} fontWeight={600} textAnchor="end">
        scaleBand
      </text>

      {/* Band rectangles */}
      {CATEGORIES.map((cat) => {
        const bx = bandScale(cat) ?? 0
        const isActive = cat === activeBand
        return (
          <g key={cat}>
            <rect
              x={bx}
              y={y}
              width={bandW}
              height={28}
              rx={3}
              fill={isActive ? '#60a5fa' : '#374151'}
              stroke={isActive ? '#93c5fd' : '#4b5563'}
              strokeWidth={isActive ? 2 : 1}
            />
            <text
              x={bx + bandW / 2}
              y={y + 18}
              textAnchor="middle"
              fill={isActive ? '#fff' : '#9ca3af'}
              fontSize={12}
              fontWeight={isActive ? 700 : 400}
            >
              {cat}
            </text>
          </g>
        )
      })}

      {/* Output value */}
      <text x={trackWidth + 14} y={y + 18} fill={LABEL_COLOR} fontSize={12} fontFamily="monospace">
        {activeBand} ({(bandScale(activeBand) ?? 0).toFixed(0)}px)
      </text>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Ordinal scale row                                                  */
/* ------------------------------------------------------------------ */
interface OrdinalRowProps {
  inputValue: number
  y: number
  trackWidth: number
}

function OrdinalRow({ inputValue, y, trackWidth }: OrdinalRowProps) {
  const ordinalScale = d3
    .scaleOrdinal<string, string>()
    .domain([...CATEGORIES])
    .range([...CHART_COLORS.slice(0, CATEGORIES.length)])

  const activeIndex = inputToCategory(inputValue)
  const activeCat = CATEGORIES[activeIndex]
  const activeColor = ordinalScale(activeCat)

  const spacing = trackWidth / CATEGORIES.length

  return (
    <g>
      {/* Label */}
      <text x={-14} y={y + 16} fill={LABEL_COLOR} fontSize={13} fontWeight={600} textAnchor="end">
        scaleOrdinal
      </text>

      {/* Colored circles for each category */}
      {CATEGORIES.map((cat, i) => {
        const cx = spacing * i + spacing / 2
        const isActive = cat === activeCat
        return (
          <g key={cat}>
            <circle
              cx={cx}
              cy={y + 12}
              r={isActive ? 14 : 10}
              fill={ordinalScale(cat)}
              opacity={isActive ? 1 : 0.4}
              stroke={isActive ? '#fff' : 'none'}
              strokeWidth={2}
            />
            <text
              x={cx}
              y={y + 16}
              textAnchor="middle"
              fill="#fff"
              fontSize={11}
              fontWeight={isActive ? 700 : 400}
            >
              {cat}
            </text>
          </g>
        )
      })}

      {/* Output */}
      <text x={trackWidth + 14} y={y + 16} fill={activeColor} fontSize={12} fontFamily="monospace" fontWeight={700}>
        {activeColor}
      </text>
    </g>
  )
}

/* ------------------------------------------------------------------ */
/*  Sequential color scale row                                         */
/* ------------------------------------------------------------------ */
interface SequentialRowProps {
  inputValue: number
  y: number
  trackWidth: number
}

function SequentialRow({ inputValue, y, trackWidth }: SequentialRowProps) {
  const colorScale = d3.scaleSequential(d3.interpolateViridis).domain([0, 100])
  const currentColor = colorScale(inputValue)

  const steps = 100
  const stepWidth = trackWidth / steps
  const markerX = (inputValue / 100) * trackWidth

  return (
    <g>
      {/* Label */}
      <text x={-14} y={y + 16} fill={LABEL_COLOR} fontSize={13} fontWeight={600} textAnchor="end">
        scaleSequential
      </text>

      {/* Gradient bar composed of thin rects */}
      {Array.from({ length: steps }, (_, i) => {
        const val = (i / (steps - 1)) * 100
        return (
          <rect key={i} x={i * stepWidth} y={y} width={stepWidth + 0.5} height={24} fill={colorScale(val)} />
        )
      })}

      {/* Rounded clip corners */}
      <rect x={0} y={y} width={trackWidth} height={24} rx={4} fill="none" stroke="#1f2937" strokeWidth={2} />

      {/* Vertical marker line */}
      <line x1={markerX} y1={y - 4} x2={markerX} y2={y + 28} stroke="#fff" strokeWidth={2} />

      {/* Marker circle */}
      <circle cx={markerX} cy={y + 12} r={6} fill={currentColor} stroke="#fff" strokeWidth={2} />

      {/* Output */}
      <text x={trackWidth + 14} y={y + 16} fill={currentColor} fontSize={12} fontFamily="monospace" fontWeight={700}>
        {currentColor}
      </text>
    </g>
  )
}

/* ================================================================== */
/*  Main Page Component                                                */
/* ================================================================== */
export default function ScalePage() {
  const [inputValue, setInputValue] = useState(50)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Scale</h1>
      <p className="text-gray-400 mb-6">
        Exploring D3 scale functions: linear, ordinal, log, and more.
      </p>

      {/* Slider control */}
      <div className="mb-6 flex items-center gap-4">
        <label className="text-gray-300 text-sm">Input Value:</label>
        <input
          type="range"
          min={0}
          max={100}
          value={inputValue}
          onChange={(e) => setInputValue(Number(e.target.value))}
          className="w-48 accent-blue-400"
        />
        <span className="text-white font-mono text-sm w-8">{inputValue}</span>
      </div>

      {/* ----- Continuous Scales ----- */}
      <h2 className="text-lg font-semibold text-gray-300 mb-3">Continuous Scales</h2>
      <ChartContainer minHeight={200}>
        {(width) => {
          const margin = { left: 130, right: 80 }
          const trackWidth = Math.max(width - margin.left - margin.right, 60)

          const linearScale = d3.scaleLinear().domain([0, 100]).range([0, trackWidth])
          const logScale = d3.scaleLog().domain([1, 100]).range([0, trackWidth]).clamp(true)
          const sqrtScale = d3.scaleSqrt().domain([0, 100]).range([0, trackWidth])

          const logInput = Math.max(inputValue, 1)

          const rows: { label: string; scale: d3.ScaleContinuousNumeric<number, number>; value: number }[] = [
            { label: 'scaleLinear', scale: linearScale, value: inputValue },
            { label: 'scaleLog', scale: logScale, value: logInput },
            { label: 'scaleSqrt', scale: sqrtScale, value: inputValue },
          ]

          return (
            <svg width={width} height={200}>
              <g transform={`translate(${margin.left}, 0)`}>
                {rows.map((row, i) => (
                  <ContinuousRow
                    key={row.label}
                    label={row.label}
                    scale={row.scale}
                    inputValue={row.value}
                    y={40 + i * 60}
                    trackWidth={trackWidth}
                  />
                ))}
              </g>
            </svg>
          )
        }}
      </ChartContainer>

      {/* ----- Categorical Scales ----- */}
      <h2 className="text-lg font-semibold text-gray-300 mt-6 mb-3">Categorical Scales</h2>
      <ChartContainer minHeight={160}>
        {(width) => {
          const margin = { left: 130, right: 100 }
          const trackWidth = Math.max(width - margin.left - margin.right, 60)

          return (
            <svg width={width} height={160}>
              <g transform={`translate(${margin.left}, 0)`}>
                <BandRow inputValue={inputValue} y={25} trackWidth={trackWidth} />
                <OrdinalRow inputValue={inputValue} y={85} trackWidth={trackWidth} />
              </g>
            </svg>
          )
        }}
      </ChartContainer>

      {/* ----- Color Scale ----- */}
      <h2 className="text-lg font-semibold text-gray-300 mt-6 mb-3">Color Scale</h2>
      <ChartContainer minHeight={100}>
        {(width) => {
          const margin = { left: 130, right: 100 }
          const trackWidth = Math.max(width - margin.left - margin.right, 60)

          return (
            <svg width={width} height={100}>
              <g transform={`translate(${margin.left}, 0)`}>
                <SequentialRow inputValue={inputValue} y={30} trackWidth={trackWidth} />
              </g>
            </svg>
          )
        }}
      </ChartContainer>
    </div>
  )
}
