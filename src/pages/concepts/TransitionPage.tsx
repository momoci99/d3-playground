import { useState, useRef, useEffect } from 'react'
import * as d3 from 'd3'
import ChartContainer from '../../components/shared/ChartContainer'
import { CHART_COLORS, LABEL_COLOR } from '../../constants/colors'

const GRID_COLOR = '#374151'

const easingFunctions: { name: string; fn: (t: number) => number }[] = [
  { name: 'easeLinear', fn: d3.easeLinear },
  { name: 'easeCubic', fn: d3.easeCubic },
  { name: 'easeBounce', fn: d3.easeBounce },
  { name: 'easeElastic', fn: d3.easeElastic },
  { name: 'easeBack', fn: d3.easeBack },
  { name: 'easeCircle', fn: d3.easeCircle },
  { name: 'easeSin', fn: d3.easeSin },
  { name: 'easeQuad', fn: d3.easeQuad },
]

export default function TransitionPage() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [animationKey, setAnimationKey] = useState(0)
  const [duration, setDuration] = useState(1500)

  useEffect(() => {
    if (!svgRef.current || size.width === 0) return

    const svg = d3.select(svgRef.current)

    // Clear SVG
    svg.selectAll('*').remove()

    const margin = { top: 30, right: 30, bottom: 20, left: 120 }
    const trackWidth = size.width - margin.left - margin.right
    const rowHeight = (size.height - margin.top - margin.bottom) / 8

    easingFunctions.forEach((easing, i) => {
      const y = margin.top + i * rowHeight

      // Label
      svg
        .append('text')
        .attr('x', 14)
        .attr('y', y + rowHeight / 2)
        .attr('dy', '0.35em')
        .attr('fill', LABEL_COLOR)
        .attr('font-size', 13)
        .text(easing.name)

      // Track line
      svg
        .append('line')
        .attr('x1', margin.left)
        .attr('y1', y + rowHeight / 2)
        .attr('x2', margin.left + trackWidth)
        .attr('y2', y + rowHeight / 2)
        .attr('stroke', GRID_COLOR)
        .attr('stroke-width', 2)

      // Animated circle
      svg
        .append('circle')
        .attr('cx', margin.left)
        .attr('cy', y + rowHeight / 2)
        .attr('r', 10)
        .attr('fill', CHART_COLORS[i])
        .transition()
        .duration(duration)
        .ease(easing.fn)
        .attr('cx', margin.left + trackWidth)
    })

    return () => {
      d3.select(svgRef.current).selectAll('*').interrupt()
    }
  }, [size.width, size.height, animationKey, duration])

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Transition</h1>
      <p className="text-gray-400 mb-6">
        Animating elements with D3 transitions and easing functions.
      </p>
      <div className="mb-6 flex items-center gap-6">
        <button
          onClick={() => setAnimationKey((k) => k + 1)}
          className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
        >
          Play Animation
        </button>
        <label className="flex items-center gap-2 text-gray-300 text-sm">
          Duration: {duration}ms
          <input
            type="range"
            min={500}
            max={3000}
            step={100}
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-40 accent-blue-400"
          />
        </label>
      </div>
      <ChartContainer minHeight={400}>
        {(width, height) => {
          if (width !== size.width || height !== size.height) {
            setTimeout(() => setSize({ width, height }), 0)
          }
          return <svg ref={svgRef} width={width} height={height} />
        }}
      </ChartContainer>
    </div>
  )
}
