import { useState } from 'react'
import * as d3 from 'd3'
import type { TreemapNode } from '../../types/chart-data'
import ChartContainer from '../../components/shared/ChartContainer'
import Tooltip from '../../components/shared/Tooltip'
import { CHART_COLORS } from '../../constants/colors'
import { DEFAULT_MARGIN } from '../../constants/chart'
import treemapData from '../../data/treemap-data.json'

export default function TreemapPage() {
  const data = treemapData as TreemapNode
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, visible: false, content: '' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Treemap</h1>
      <p className="text-gray-400 mb-6">
        A treemap visualization using D3 hierarchy and treemap layout.
      </p>
      <div className="relative">
        <ChartContainer>
          {(width, height) => {
            const margin = DEFAULT_MARGIN
            const innerW = width - margin.left - margin.right
            const innerH = height - margin.top - margin.bottom

            const root = d3
              .hierarchy(data)
              .sum((d) => d.value ?? 0)
              .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))

            d3.treemap<TreemapNode>()
              .size([innerW, innerH])
              .tile(d3.treemapSquarify)
              .padding(2)
              .round(true)(root)

            const parentNames = data.children?.map((c) => c.name) ?? []
            const colorScale = d3
              .scaleOrdinal<string, string>()
              .domain(parentNames)
              .range([...CHART_COLORS])

            const leaves = root.leaves() as d3.HierarchyRectangularNode<TreemapNode>[]

            return (
              <svg width={width} height={height}>
                <g transform={`translate(${margin.left},${margin.top})`}>
                  {leaves.map((leaf, i) => {
                    const x0 = leaf.x0
                    const y0 = leaf.y0
                    const x1 = leaf.x1
                    const y1 = leaf.y1
                    const cellW = x1 - x0
                    const cellH = y1 - y0

                    const parentName = leaf.parent?.data.name ?? ''
                    const baseColor = colorScale(parentName)
                    const isHovered = hoveredIndex === i
                    const fill = isHovered
                      ? d3.color(baseColor)?.brighter(0.5)?.toString() ?? baseColor
                      : baseColor

                    const showName = cellW > 40 && cellH > 24
                    const showValue = cellW > 40 && cellH > 40

                    return (
                      <g key={`${parentName}-${leaf.data.name}`}>
                        <rect
                          x={x0}
                          y={y0}
                          width={cellW}
                          height={cellH}
                          fill={fill}
                          opacity={isHovered ? 1 : 0.85}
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
                              content: `${leaf.data.name}: ${leaf.data.value}`,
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
                        {showName && (
                          <text
                            x={x0 + cellW / 2}
                            y={y0 + cellH / 2 + (showValue ? -6 : 0)}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="#fff"
                            fontSize={12}
                            fontWeight={600}
                            pointerEvents="none"
                          >
                            {leaf.data.name}
                          </text>
                        )}
                        {showValue && (
                          <text
                            x={x0 + cellW / 2}
                            y={y0 + cellH / 2 + 10}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="#fff"
                            fontSize={11}
                            opacity={0.8}
                            pointerEvents="none"
                          >
                            {leaf.data.value}
                          </text>
                        )}
                      </g>
                    )
                  })}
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
