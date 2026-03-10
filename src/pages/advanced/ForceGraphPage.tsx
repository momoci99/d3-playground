import { useRef, useState, useEffect } from 'react'
import * as d3 from 'd3'
import type { ForceGraphData } from '../../types/chart-data'
import ChartContainer from '../../components/shared/ChartContainer'
import Tooltip from '../../components/shared/Tooltip'
import { CHART_COLORS } from '../../constants/colors'
import graphData from '../../data/force-graph-data.json'

interface SimNode extends d3.SimulationNodeDatum {
  id: string
  group: number
}

interface SimLink extends d3.SimulationLinkDatum<SimNode> {
  value: number
}

function drag(simulation: d3.Simulation<SimNode, SimLink>) {
  return d3
    .drag<SVGCircleElement, SimNode>()
    .on('start', (event: d3.D3DragEvent<SVGCircleElement, SimNode, SimNode>, d) => {
      if (!event.active) simulation.alphaTarget(0.3).restart()
      d.fx = d.x
      d.fy = d.y
    })
    .on('drag', (event: d3.D3DragEvent<SVGCircleElement, SimNode, SimNode>, d) => {
      d.fx = event.x
      d.fy = event.y
    })
    .on('end', (event: d3.D3DragEvent<SVGCircleElement, SimNode, SimNode>, d) => {
      if (!event.active) simulation.alphaTarget(0)
      d.fx = null
      d.fy = null
    })
}

export default function ForceGraphPage() {
  const data = graphData as ForceGraphData
  const svgRef = useRef<SVGSVGElement>(null)
  const simulationRef = useRef<d3.Simulation<SimNode, SimLink> | null>(null)
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, visible: false, content: '' })
  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    if (!svgRef.current || size.width === 0 || size.height === 0) return

    // Clear previous SVG content
    d3.select(svgRef.current).selectAll('*').remove()

    // Deep copy data to avoid mutation issues
    const nodes: SimNode[] = data.nodes.map((d) => ({ ...d }))
    const links: SimLink[] = data.links.map((d) => ({ ...d }))

    const svg = d3.select(svgRef.current)

    // Create simulation
    const simulation = d3
      .forceSimulation<SimNode>(nodes)
      .force(
        'link',
        d3
          .forceLink<SimNode, SimLink>(links)
          .id((d) => d.id)
          .distance(60),
      )
      .force('charge', d3.forceManyBody().strength(-200))
      .force('center', d3.forceCenter(size.width / 2, size.height / 2))
      .force('collide', d3.forceCollide(15))

    simulationRef.current = simulation

    // Create links
    const link = svg
      .append('g')
      .selectAll<SVGLineElement, SimLink>('line')
      .data(links)
      .join('line')
      .attr('stroke', '#4b5563')
      .attr('stroke-opacity', 0.6)
      .attr('stroke-width', (d) => Math.sqrt(d.value))

    // Create nodes
    const node = svg
      .append('g')
      .selectAll<SVGCircleElement, SimNode>('circle')
      .data(nodes)
      .join('circle')
      .attr('r', 8)
      .attr('fill', (d) => CHART_COLORS[d.group % CHART_COLORS.length])
      .attr('stroke', '#fff')
      .attr('stroke-width', 1.5)
      .style('cursor', 'grab')
      .call(drag(simulation))

    // Add labels
    const label = svg
      .append('g')
      .selectAll<SVGTextElement, SimNode>('text')
      .data(nodes)
      .join('text')
      .text((d) => d.id)
      .attr('font-size', 10)
      .attr('fill', '#d1d5db')
      .attr('dx', 12)
      .attr('dy', 4)
      .style('pointer-events', 'none')

    // Tooltip events on nodes
    node
      .on('mouseenter', function (event: MouseEvent, d: SimNode) {
        const container = (event.currentTarget as Element).closest('.relative')
        if (!container) return
        const rect = container.getBoundingClientRect()
        d3.select(this).attr('stroke-width', 3)
        setTooltip({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
          visible: true,
          content: `${d.id} (Group ${d.group})`,
        })
      })
      .on('mousemove', function (event: MouseEvent) {
        const container = (event.currentTarget as Element).closest('.relative')
        if (!container) return
        const rect = container.getBoundingClientRect()
        setTooltip((prev) => ({
          ...prev,
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        }))
      })
      .on('mouseleave', function () {
        d3.select(this).attr('stroke-width', 1.5)
        setTooltip((prev) => ({ ...prev, visible: false }))
      })

    // Update positions on each tick
    simulation.on('tick', () => {
      link
        .attr('x1', (d) => (d.source as SimNode).x!)
        .attr('y1', (d) => (d.source as SimNode).y!)
        .attr('x2', (d) => (d.target as SimNode).x!)
        .attr('y2', (d) => (d.target as SimNode).y!)

      node.attr('cx', (d) => d.x!).attr('cy', (d) => d.y!)

      label.attr('x', (d) => d.x!).attr('y', (d) => d.y!)
    })

    return () => {
      simulation.stop()
    }
  }, [size.width, size.height, data])

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Force-Directed Graph</h1>
      <p className="text-gray-400 mb-6">
        A force-directed graph using D3 force simulation. Drag nodes to reposition them.
      </p>
      <div className="relative">
        <ChartContainer>
          {(width, height) => {
            if (width !== size.width || height !== size.height) {
              setTimeout(() => setSize({ width, height }), 0)
            }
            return <svg ref={svgRef} width={width} height={height} />
          }}
        </ChartContainer>
        <Tooltip x={tooltip.x} y={tooltip.y} visible={tooltip.visible}>
          {tooltip.content}
        </Tooltip>
      </div>
    </div>
  )
}
