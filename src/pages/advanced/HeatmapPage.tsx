import { useState } from 'react'
import * as d3 from 'd3'
import type { HeatmapDataPoint } from '../../types/chart-data'
import ChartContainer from '../../components/shared/ChartContainer'
import Tooltip from '../../components/shared/Tooltip'
import Axis from '../../components/shared/Axis'
import { DEFAULT_MARGIN } from '../../constants/chart'
import heatmapData from '../../data/heatmap-data.json'

export default function HeatmapPage() {
  const data = heatmapData as HeatmapDataPoint[]
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, visible: false, content: '' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Heatmap</h1>
      <p className="text-gray-400 mb-6">
        A heatmap using D3 color scales and matrix data.
      </p>
      <div className="relative">
        <ChartContainer>
          {(width, height) => {
            const margin = DEFAULT_MARGIN
            const innerW = width - margin.left - margin.right
            const innerH = height - margin.top - margin.bottom

            const rows = [...new Set(data.map((d) => d.row))]
            const cols = [...new Set(data.map((d) => d.col))]

            const xScale = d3
              .scaleBand()
              .domain(cols)
              .range([0, innerW])
              .padding(0.05)

            const yScale = d3
              .scaleBand()
              .domain(rows)
              .range([0, innerH])
              .padding(0.05)

            const maxValue = d3.max(data, (d) => d.value) ?? 10
            const colorScale = d3.scaleSequential(d3.interpolateBlues).domain([0, maxValue])

            return (
              <svg width={width} height={height}>
                <g transform={`translate(${margin.left},${margin.top})`}>
                  <Axis orient="bottom" scale={xScale} transform={`translate(0,${innerH})`} />
                  <Axis orient="left" scale={yScale} />
                  {data.map((d, i) => (
                    <rect
                      key={`${d.row}-${d.col}`}
                      x={xScale(d.col) ?? 0}
                      y={yScale(d.row) ?? 0}
                      width={xScale.bandwidth()}
                      height={yScale.bandwidth()}
                      fill={colorScale(d.value)}
                      stroke={hoveredIndex === i ? '#fff' : 'none'}
                      strokeWidth={hoveredIndex === i ? 2 : 0}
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
                          content: `${d.row} ${d.col}: ${d.value}`,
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
