import { useId, useState } from 'react'
import * as d3 from 'd3'
import type { TimeSeriesPoint } from '../../types/chart-data'
import ChartContainer from '../../components/shared/ChartContainer'
import Tooltip from '../../components/shared/Tooltip'
import Axis from '../../components/shared/Axis'
import { CHART_COLORS } from '../../constants/colors'
import { DEFAULT_MARGIN } from '../../constants/chart'
import areaData from '../../data/area-chart-data.json'

export default function AreaChartPage() {
  const data = areaData as TimeSeriesPoint[]
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, visible: false, content: '' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const gradientId = useId()

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Area Chart</h1>
      <p className="text-gray-400 mb-6">
        An area chart using D3 area generator with gradient fill.
      </p>
      <div className="relative">
        <ChartContainer>
          {(width, height) => {
            const margin = DEFAULT_MARGIN
            const innerW = width - margin.left - margin.right
            const innerH = height - margin.top - margin.bottom

            const xScale = d3
              .scalePoint()
              .domain(data.map((d) => d.date))
              .range([0, innerW])

            const yScale = d3
              .scaleLinear()
              .domain([0, d3.max(data, (d) => d.value) ?? 100])
              .nice()
              .range([innerH, 0])

            const areaGenerator = d3
              .area<TimeSeriesPoint>()
              .x((d) => xScale(d.date) ?? 0)
              .y0(innerH)
              .y1((d) => yScale(d.value))

            const lineGenerator = d3
              .line<TimeSeriesPoint>()
              .x((d) => xScale(d.date) ?? 0)
              .y((d) => yScale(d.value))

            return (
              <svg width={width} height={height}>
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={CHART_COLORS[2]} stopOpacity={0.6} />
                    <stop offset="100%" stopColor={CHART_COLORS[2]} stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <g transform={`translate(${margin.left},${margin.top})`}>
                  <Axis orient="bottom" scale={xScale} transform={`translate(0,${innerH})`} />
                  <Axis orient="left" scale={yScale} />
                  <path d={areaGenerator(data) ?? ''} fill={`url(#${gradientId})`} />
                  <path
                    d={lineGenerator(data) ?? ''}
                    fill="none"
                    stroke={CHART_COLORS[2]}
                    strokeWidth={2}
                  />
                  {data.map((d, i) => (
                    <circle
                      key={d.date}
                      cx={xScale(d.date) ?? 0}
                      cy={yScale(d.value)}
                      r={hoveredIndex === i ? 6 : 4}
                      fill={hoveredIndex === i ? CHART_COLORS[3] : CHART_COLORS[2]}
                      className="cursor-pointer transition-all duration-150"
                      onMouseEnter={() => {
                        setHoveredIndex(i)
                        setTooltip({
                          x: margin.left + (xScale(d.date) ?? 0),
                          y: margin.top + yScale(d.value),
                          visible: true,
                          content: `${d.date}: ${d.value}`,
                        })
                      }}
                      onMouseLeave={() => {
                        setHoveredIndex(null)
                        setTooltip((prev) => ({ ...prev, visible: false }))
                      }}
                    />
                  ))}
                </g>
              </svg>
            )
          }}
        </ChartContainer>
        <Tooltip x={tooltip.x} y={tooltip.y} visible={tooltip.visible}>
          {tooltip.content}
        </Tooltip>
      </div>
    </div>
  )
}
