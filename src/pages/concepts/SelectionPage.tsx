import { useState, useRef, useEffect } from 'react'
import * as d3 from 'd3'
import ChartContainer from '../../components/shared/ChartContainer'
import { LABEL_COLOR } from '../../constants/colors'

const INITIAL_DATA = [10, 20, 30, 40, 50]

export default function SelectionPage() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [data, setData] = useState<number[]>(INITIAL_DATA)

  const handleAdd = () => {
    setData((prev) => {
      if (prev.length >= 12) return prev
      return [...prev, Math.floor(Math.random() * 90) + 10]
    })
  }

  const handleRemoveLast = () => {
    setData((prev) => prev.slice(0, -1))
  }

  const handleShuffle = () => {
    setData((prev) => prev.map(() => Math.floor(Math.random() * 90) + 10))
  }

  const handleReset = () => {
    setData(INITIAL_DATA)
  }

  useEffect(() => {
    if (!svgRef.current || size.width === 0) return

    const margin = { top: 20, right: 30, bottom: 40, left: 50 }
    const innerW = size.width - margin.left - margin.right
    const innerH = size.height - margin.top - margin.bottom

    const svg = d3.select(svgRef.current)

    // Ensure the main group exists (create once)
    let g = svg.select<SVGGElement>('g.main')
    if (g.empty()) {
      g = svg
        .append('g')
        .attr('class', 'main')
        .attr('transform', `translate(${margin.left},${margin.top})`)
    } else {
      g.attr('transform', `translate(${margin.left},${margin.top})`)
    }

    const yScale = d3.scaleLinear().domain([0, 100]).range([innerH, 0])
    const gap = 8
    const barWidth = Math.min(60, (innerW - gap * (data.length - 1)) / data.length)

    // DATA JOIN with key function (use index as string for key)
    const bars = g.selectAll<SVGRectElement, number>('rect.bar').data(data)

    // EXIT - color red, animate out
    bars
      .exit()
      .attr('fill', '#f87171')
      .transition()
      .duration(500)
      .attr('y', innerH)
      .attr('height', 0)
      .attr('opacity', 0)
      .remove()

    // ENTER - color green, animate in
    const enter = bars
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', (_, i) => i * (barWidth + gap))
      .attr('y', innerH)
      .attr('width', barWidth)
      .attr('height', 0)
      .attr('fill', '#34d399')
      .attr('rx', 4)

    // ENTER + UPDATE merge - transition to final position, color blue
    enter
      .merge(bars)
      .transition()
      .duration(500)
      .attr('x', (_, i) => i * (barWidth + gap))
      .attr('y', (d) => yScale(d))
      .attr('width', barWidth)
      .attr('height', (d) => innerH - yScale(d))
      .attr('fill', '#60a5fa')

    // Value labels
    const labels = g.selectAll<SVGTextElement, number>('text.value').data(data)

    labels.exit().transition().duration(500).attr('opacity', 0).remove()

    const enterLabels = labels
      .enter()
      .append('text')
      .attr('class', 'value')
      .attr('text-anchor', 'middle')
      .attr('fill', LABEL_COLOR)
      .attr('font-size', 12)
      .attr('opacity', 0)

    enterLabels
      .merge(labels)
      .transition()
      .duration(500)
      .attr('x', (_, i) => i * (barWidth + gap) + barWidth / 2)
      .attr('y', (d) => yScale(d) - 8)
      .text((d) => d)
      .attr('opacity', 1)
  }, [data, size.width, size.height])

  const btnClass =
    'px-3 py-1.5 bg-gray-700 text-gray-300 rounded text-sm hover:bg-gray-600'

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Selection</h1>
      <p className="text-gray-400 mb-6">
        D3 selection patterns: select, selectAll, enter, update, exit.
      </p>

      {/* Controls */}
      <div className="mb-4 flex items-center gap-3 flex-wrap">
        <button className={btnClass} onClick={handleAdd}>
          Add Random
        </button>
        <button className={btnClass} onClick={handleRemoveLast}>
          Remove Last
        </button>
        <button className={btnClass} onClick={handleShuffle}>
          Shuffle
        </button>
        <button className={btnClass} onClick={handleReset}>
          Reset
        </button>
      </div>

      {/* Current data display */}
      <div className="mb-4 text-sm">
        <span className="text-gray-400">Current data: </span>
        <span className="text-white font-mono">[{data.join(', ')}]</span>
      </div>

      {/* Legend */}
      <div className="mb-6 flex items-center gap-6 text-sm">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-emerald-400 inline-block" />
          <span className="text-gray-300">Enter</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-blue-400 inline-block" />
          <span className="text-gray-300">Update</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm bg-red-400 inline-block" />
          <span className="text-gray-300">Exit</span>
        </span>
      </div>

      <ChartContainer minHeight={350}>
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
