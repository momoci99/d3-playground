import { useState } from 'react'
import * as d3 from 'd3'
import type { BarDataPoint } from '../../types/chart-data'
import ChartContainer from '../../components/shared/ChartContainer'
import Tooltip from '../../components/shared/Tooltip'
import Axis from '../../components/shared/Axis'
import { CHART_COLORS } from '../../constants/colors'
import { DEFAULT_MARGIN } from '../../constants/chart'
import barData from '../../data/bar-chart-data.json'

export default function BarChartPage() {
  const data = barData as BarDataPoint[]
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, visible: false, content: '' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Bar Chart</h1>
      <p className="text-gray-400 mb-6">
        A bar chart using D3 scaleBand and scaleLinear with hover tooltips.
      </p>
      <div className="relative">
        <ChartContainer>
          {(width, height) => {
            const margin = DEFAULT_MARGIN
            const innerW = width - margin.left - margin.right
            const innerH = height - margin.top - margin.bottom

            const xScale = d3
              .scaleBand()
              .domain(data.map((d) => d.category))
              .range([0, innerW])
              .padding(0.2)

            const yScale = d3
              .scaleLinear()
              .domain([0, d3.max(data, (d) => d.value) ?? 100])
              .nice()
              .range([innerH, 0])

            return (
              <svg width={width} height={height}>
                <g transform={`translate(${margin.left},${margin.top})`}>
                  <Axis orient="bottom" scale={xScale} transform={`translate(0,${innerH})`} />
                  <Axis orient="left" scale={yScale} />
                  {data.map((d, i) => (
                    <rect
                      key={d.category}
                      x={xScale(d.category) ?? 0}
                      y={yScale(d.value)}
                      width={xScale.bandwidth()}
                      height={innerH - yScale(d.value)}
                      fill={hoveredIndex === i ? CHART_COLORS[1] : CHART_COLORS[0]}
                      className="transition-colors duration-150 cursor-pointer"
                      onMouseEnter={(e) => {
                        setHoveredIndex(i)
                        const container = e.currentTarget.closest('.relative')
                        if (!container) return
                        const rect = container.getBoundingClientRect()
                        setTooltip({
                          x: e.clientX - rect.left,
                          y: e.clientY - rect.top,
                          visible: true,
                          content: `${d.category}: ${d.value}`,
                        })
                      }}
                      onMouseMove={(e) => {
                        const container = e.currentTarget.closest('.relative')
                        if (!container) return
                        const rect = container.getBoundingClientRect()
                        setTooltip((prev) => ({
                          ...prev,
                          x: e.clientX - rect.left,
                          y: e.clientY - rect.top,
                        }))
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
