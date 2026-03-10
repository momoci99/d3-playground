import { useState } from 'react'
import * as d3 from 'd3'
import ChartContainer from '../../components/shared/ChartContainer'
import Axis from '../../components/shared/Axis'
import { GRID_COLOR, LABEL_COLOR } from '../../constants/colors'

type FormatType = 'default' | 'currency' | 'percent' | 'si'

export default function AxisPage() {
  const [tickCount, setTickCount] = useState(5)
  const [formatType, setFormatType] = useState<FormatType>('default')
  const [showGridLines, setShowGridLines] = useState(false)

  const getDomainForFormat = (fmt: FormatType): [number, number] => {
    switch (fmt) {
      case 'percent':
        return [0, 1]
      case 'si':
        return [0, 1000000]
      default:
        return [0, 100]
    }
  }

  const getTickFormat = (
    fmt: FormatType,
  ): ((domainValue: d3.NumberValue, index: number) => string) | undefined => {
    switch (fmt) {
      case 'currency':
        return (d: d3.NumberValue) => d3.format('$,.0f')(d)
      case 'percent':
        return (d: d3.NumberValue) => d3.format('.0%')(d)
      case 'si':
        return (d: d3.NumberValue) => d3.format('.2s')(d)
      default:
        return undefined
    }
  }

  const formatButtons: FormatType[] = ['default', 'currency', 'percent', 'si']

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Axis</h1>
      <p className="text-gray-400 mb-6">
        Understanding D3 axis generation and customization.
      </p>

      <h2 className="text-xl font-semibold text-white mb-4">
        Axis Orientations
      </h2>
      <ChartContainer minHeight={350}>
        {(width, height) => {
          const margin = { top: 60, right: 70, bottom: 60, left: 70 }
          const innerW = width - margin.left - margin.right
          const innerH = height - margin.top - margin.bottom

          const xScale = d3.scaleLinear().domain([0, 100]).range([0, innerW])
          const yScale = d3
            .scaleLinear()
            .domain([0, 100])
            .range([innerH, 0])

          return (
            <svg width={width} height={height}>
              <g transform={`translate(${margin.left},${margin.top})`}>
                {/* Top axis */}
                <Axis orient="top" scale={xScale} />
                <text
                  x={innerW / 2}
                  y={-40}
                  textAnchor="middle"
                  fill={LABEL_COLOR}
                  fontSize={13}
                >
                  axisTop
                </text>

                {/* Bottom axis */}
                <Axis
                  orient="bottom"
                  scale={xScale}
                  transform={`translate(0,${innerH})`}
                />
                <text
                  x={innerW / 2}
                  y={innerH + 45}
                  textAnchor="middle"
                  fill={LABEL_COLOR}
                  fontSize={13}
                >
                  axisBottom
                </text>

                {/* Left axis */}
                <Axis orient="left" scale={yScale} />
                <text
                  x={-45}
                  y={innerH / 2}
                  textAnchor="middle"
                  fill={LABEL_COLOR}
                  fontSize={13}
                  transform={`rotate(-90,-45,${innerH / 2})`}
                >
                  axisLeft
                </text>

                {/* Right axis */}
                <Axis
                  orient="right"
                  scale={yScale}
                  transform={`translate(${innerW},0)`}
                />
                <text
                  x={innerW + 45}
                  y={innerH / 2}
                  textAnchor="middle"
                  fill={LABEL_COLOR}
                  fontSize={13}
                  transform={`rotate(90,${innerW + 45},${innerH / 2})`}
                >
                  axisRight
                </text>
              </g>
            </svg>
          )
        }}
      </ChartContainer>

      <h2 className="text-xl font-semibold text-white mt-8 mb-4">
        Tick Customization
      </h2>
      <div className="flex flex-wrap items-center gap-6 mb-4 text-sm text-gray-300">
        {/* Tick count slider */}
        <label className="flex items-center gap-2">
          <span>Ticks: {tickCount}</span>
          <input
            type="range"
            min={2}
            max={20}
            value={tickCount}
            onChange={(e) => setTickCount(Number(e.target.value))}
            className="accent-blue-400"
          />
        </label>

        {/* Format type buttons */}
        <div className="flex items-center gap-2">
          <span>Format:</span>
          {formatButtons.map((fmt) => {
            const isActive = formatType === fmt
            return (
              <button
                key={fmt}
                onClick={() => setFormatType(fmt)}
                className={`px-3 py-1 rounded text-sm ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {fmt}
              </button>
            )
          })}
        </div>

        {/* Grid lines toggle */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={showGridLines}
            onChange={(e) => setShowGridLines(e.target.checked)}
            className="accent-blue-400"
          />
          <span>Grid lines</span>
        </label>
      </div>

      <ChartContainer minHeight={120}>
        {(width, height) => {
          const margin = { top: 20, right: 30, bottom: 40, left: 30 }
          const innerW = width - margin.left - margin.right
          const innerH = height - margin.top - margin.bottom

          const domain = getDomainForFormat(formatType)
          const xScale = d3
            .scaleLinear()
            .domain(domain)
            .range([0, innerW])

          const tickFormat = getTickFormat(formatType)
          const ticks = xScale.ticks(tickCount)

          return (
            <svg width={width} height={height}>
              <g transform={`translate(${margin.left},${margin.top})`}>
                {showGridLines &&
                  ticks.map((tick) => (
                    <line
                      key={tick}
                      x1={xScale(tick)}
                      x2={xScale(tick)}
                      y1={0}
                      y2={innerH}
                      stroke={GRID_COLOR}
                      strokeWidth={1}
                    />
                  ))}

                <Axis
                  orient="bottom"
                  scale={xScale}
                  transform={`translate(0,${innerH})`}
                  tickCount={tickCount}
                  tickFormat={tickFormat}
                />
              </g>
            </svg>
          )
        }}
      </ChartContainer>
    </div>
  )
}
