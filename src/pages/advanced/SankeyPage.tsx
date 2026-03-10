import { useState } from 'react'
import { sankey, sankeyLinkHorizontal } from 'd3-sankey'
import type { SankeyGraph } from 'd3-sankey'
import type { SankeyData } from '../../types/chart-data'
import ChartContainer from '../../components/shared/ChartContainer'
import Tooltip from '../../components/shared/Tooltip'
import { CHART_COLORS } from '../../constants/colors'
import { DEFAULT_MARGIN } from '../../constants/chart'
import sankeyRawData from '../../data/sankey-data.json'

interface SNode {
  name: string
}

interface SLink {
  value: number
}

type LayoutNode = SNode & {
  x0?: number
  x1?: number
  y0?: number
  y1?: number
  index?: number
  value?: number
  sourceLinks?: LayoutLink[]
  targetLinks?: LayoutLink[]
}

type LayoutLink = SLink & {
  source: number | string | LayoutNode
  target: number | string | LayoutNode
  width?: number
  y0?: number
  y1?: number
  index?: number
}

export default function SankeyPage() {
  const data = sankeyRawData as SankeyData
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, visible: false, content: '' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [hoveredLinkIndex, setHoveredLinkIndex] = useState<number | null>(null)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Sankey Diagram</h1>
      <p className="text-gray-400 mb-6">
        A Sankey diagram showing flow between nodes.
      </p>
      <div className="relative">
        <ChartContainer>
          {(width, height) => {
            const margin = DEFAULT_MARGIN

            const sankeyLayout = sankey<SankeyGraph<SNode, SLink>, SNode, SLink>()
              .nodeId((node: { index?: number }) => node.index ?? 0)
              .nodeWidth(20)
              .nodePadding(10)
              .extent([
                [margin.left, margin.top],
                [width - margin.right, height - margin.bottom],
              ])

            const graph = sankeyLayout({
              nodes: data.nodes.map((d) => ({ ...d })),
              links: data.links.map((d) => ({ ...d })),
            })

            const nodes = graph.nodes as LayoutNode[]
            const links = graph.links as LayoutLink[]

            const linkPathGenerator = sankeyLinkHorizontal<SNode, SLink>()

            const getNodeColor = (nodeIndex: number) =>
              CHART_COLORS[nodeIndex % CHART_COLORS.length]

            const getSourceIndex = (link: LayoutLink): number => {
              if (typeof link.source === 'object' && link.source !== null) {
                return link.source.index ?? 0
              }
              return typeof link.source === 'number' ? link.source : 0
            }

            const getSourceName = (link: LayoutLink): string => {
              if (typeof link.source === 'object' && link.source !== null) {
                return link.source.name
              }
              return String(link.source)
            }

            const getTargetName = (link: LayoutLink): string => {
              if (typeof link.target === 'object' && link.target !== null) {
                return link.target.name
              }
              return String(link.target)
            }

            const isLinkConnectedToNode = (link: LayoutLink, nodeIndex: number): boolean => {
              const srcIdx =
                typeof link.source === 'object' && link.source !== null
                  ? link.source.index
                  : link.source
              const tgtIdx =
                typeof link.target === 'object' && link.target !== null
                  ? link.target.index
                  : link.target
              return srcIdx === nodeIndex || tgtIdx === nodeIndex
            }

            return (
              <svg width={width} height={height}>
                {/* Links */}
                <g fill="none">
                  {links.map((link, i) => {
                    const sourceIndex = getSourceIndex(link)
                    const linkColor = getNodeColor(sourceIndex)
                    const isHoveredLink = hoveredLinkIndex === i
                    const isNodeHovered = hoveredIndex !== null
                    const isConnected =
                      hoveredIndex !== null && isLinkConnectedToNode(link, hoveredIndex)

                    let opacity = 0.4
                    if (isHoveredLink) {
                      opacity = 0.8
                    } else if (isNodeHovered && isConnected) {
                      opacity = 0.7
                    } else if (isNodeHovered && !isConnected) {
                      opacity = 0.1
                    }

                    // Cast link to the expected type for the path generator
                    const pathData = linkPathGenerator(
                      link as unknown as Parameters<typeof linkPathGenerator>[0]
                    )

                    return (
                      <path
                        key={i}
                        d={pathData ?? undefined}
                        stroke={linkColor}
                        strokeWidth={Math.max(1, link.width ?? 1)}
                        opacity={opacity}
                        className="transition-opacity duration-150 cursor-pointer"
                        onMouseEnter={(e) => {
                          setHoveredLinkIndex(i)
                          const container = e.currentTarget.closest('.relative')
                          if (!container) return
                          const rect = container.getBoundingClientRect()
                          setTooltip({
                            x: e.clientX - rect.left,
                            y: e.clientY - rect.top,
                            visible: true,
                            content: `${getSourceName(link)} \u2192 ${getTargetName(link)}: ${link.value}`,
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
                          setHoveredLinkIndex(null)
                          setTooltip((prev) => ({ ...prev, visible: false }))
                        }}
                      />
                    )
                  })}
                </g>

                {/* Nodes */}
                <g>
                  {nodes.map((node, i) => {
                    const x0 = node.x0 ?? 0
                    const x1 = node.x1 ?? 0
                    const y0 = node.y0 ?? 0
                    const y1 = node.y1 ?? 0
                    const nodeColor = getNodeColor(i)
                    const isHovered = hoveredIndex === i

                    const nodeValue = node.value ?? 0
                    const midX = (x0 + x1) / 2
                    const chartMidX = width / 2
                    const isLeftSide = midX < chartMidX
                    const labelX = isLeftSide ? x1 + 6 : x0 - 6
                    const textAnchor = isLeftSide ? 'start' : 'end'

                    return (
                      <g key={i}>
                        <rect
                          x={x0}
                          y={y0}
                          width={x1 - x0}
                          height={y1 - y0}
                          fill={nodeColor}
                          opacity={isHovered ? 1 : 0.85}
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
                              content: `${node.name}: ${nodeValue}`,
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
                        <text
                          x={labelX}
                          y={(y0 + y1) / 2}
                          textAnchor={textAnchor}
                          dominantBaseline="central"
                          fill="#d1d5db"
                          fontSize={12}
                          fontWeight={500}
                          pointerEvents="none"
                        >
                          {node.name}
                        </text>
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
