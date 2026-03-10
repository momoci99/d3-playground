import { useState } from 'react'
import * as d3 from 'd3'
import type { PieDataPoint } from '../../types/chart-data'
import type { PieArcDatum } from 'd3'
import ChartContainer from '../../components/shared/ChartContainer'
import Tooltip from '../../components/shared/Tooltip'
import { CHART_COLORS } from '../../constants/colors'
import pieData from '../../data/pie-chart-data.json'

const CHART_MODE = { PIE: 'pie', DONUT: 'donut' } as const
type ChartMode = (typeof CHART_MODE)[keyof typeof CHART_MODE]

export default function PieChartPage() {
  const data = pieData as PieDataPoint[]
  const [mode, setMode] = useState<ChartMode>(CHART_MODE.PIE)
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, visible: false, content: '' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Pie / Donut Chart</h1>
      <p className="text-gray-400 mb-4">
        A pie and donut chart using D3 arc and pie generators.
      </p>
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setMode(CHART_MODE.PIE)}
          className={`px-4 py-1 rounded text-sm ${
            mode === CHART_MODE.PIE
              ? 'bg-blue-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          Pie
        </button>
        <button
          onClick={() => setMode(CHART_MODE.DONUT)}
          className={`px-4 py-1 rounded text-sm ${
            mode === CHART_MODE.DONUT
              ? 'bg-blue-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          Donut
        </button>
      </div>
      <div className="relative">
        <ChartContainer>
          {(width, height) => {
            const radius = Math.min(width, height) / 2 - 20
            const innerRadius = mode === CHART_MODE.DONUT ? radius * 0.55 : 0

            const pieGenerator = d3
              .pie<PieDataPoint>()
              .value((d) => d.value)
              .sort(null)

            const arcGenerator = d3
              .arc<PieArcDatum<PieDataPoint>>()
              .innerRadius(innerRadius)
              .outerRadius(radius)

            const arcs = pieGenerator(data)

            return (
              <svg width={width} height={height}>
                <g transform={`translate(${width / 2},${height / 2})`}>
                  {arcs.map((arc, i) => (
                    <path
                      key={arc.data.label}
                      d={arcGenerator(arc) ?? ''}
                      fill={CHART_COLORS[i % CHART_COLORS.length]}
                      opacity={hoveredIndex === null || hoveredIndex === i ? 1 : 0.4}
                      stroke="#1f2937"
                      strokeWidth={2}
                      className="transition-opacity duration-150 cursor-pointer"
                      onMouseEnter={(e) => {
                        setHoveredIndex(i)
                        const container = e.currentTarget.closest('.relative')
                        if (!container) return
                        const rect = container.getBoundingClientRect()
                        setTooltip({
                          x: e.clientX - rect.left,
                          y: e.clientY - rect.top,
                          visible: true,
                          content: `${arc.data.label}: ${arc.data.value} (${Math.round((arc.data.value / total) * 100)}%)`,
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
