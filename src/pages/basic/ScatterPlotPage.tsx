import { useState } from 'react'
import * as d3 from 'd3'
import type { ScatterDataPoint } from '../../types/chart-data'
import ChartContainer from '../../components/shared/ChartContainer'
import Tooltip from '../../components/shared/Tooltip'
import Axis from '../../components/shared/Axis'
import { CHART_COLORS } from '../../constants/colors'
import { DEFAULT_MARGIN } from '../../constants/chart'
import scatterData from '../../data/scatter-plot-data.json'

export default function ScatterPlotPage() {
  const data = scatterData as ScatterDataPoint[]
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, visible: false, content: '' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Scatter Plot</h1>
      <p className="text-gray-400 mb-6">
        A scatter plot using D3 linear scales with colored circle elements.
      </p>
      <div className="relative">
        <ChartContainer>
          {(width, height) => {
            const margin = DEFAULT_MARGIN
            const innerW = width - margin.left - margin.right
            const innerH = height - margin.top - margin.bottom

            const xScale = d3
              .scaleLinear()
              .domain([0, d3.max(data, (d) => d.x) ?? 100])
              .nice()
              .range([0, innerW])

            const yScale = d3
              .scaleLinear()
              .domain([0, d3.max(data, (d) => d.y) ?? 100])
              .nice()
              .range([innerH, 0])

            return (
              <svg width={width} height={height}>
                <g transform={`translate(${margin.left},${margin.top})`}>
                  <Axis orient="bottom" scale={xScale} transform={`translate(0,${innerH})`} />
                  <Axis orient="left" scale={yScale} />
                  {data.map((d, i) => (
                    <circle
                      key={d.label}
                      cx={xScale(d.x)}
                      cy={yScale(d.y)}
                      r={hoveredIndex === i ? 8 : 5}
                      fill={CHART_COLORS[i % CHART_COLORS.length]}
                      opacity={0.8}
                      className="cursor-pointer transition-all duration-150"
                      onMouseEnter={() => {
                        setHoveredIndex(i)
                        setTooltip({
                          x: margin.left + xScale(d.x),
                          y: margin.top + yScale(d.y),
                          visible: true,
                          content: `${d.label} (${d.x}, ${d.y})`,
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
