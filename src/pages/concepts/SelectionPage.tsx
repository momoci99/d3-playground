import { useState, useRef, useEffect } from 'react'
import * as d3 from 'd3'
import ChartContainer from '../../components/shared/ChartContainer'
import { LABEL_COLOR } from '../../constants/colors'

const INITIAL_DATA = [10, 20, 30, 40, 50]

const ENTER_COLOR = '#34d399'
const UPDATE_COLOR = '#60a5fa'
const EXIT_COLOR = '#f87171'

export default function SelectionPage() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [data, setData] = useState<number[]>(INITIAL_DATA)
  const prevDataRef = useRef<number[]>(INITIAL_DATA)
  const [prevData, setPrevData] = useState<number[]>(INITIAL_DATA)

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

  // Snapshot previous data before D3 updates DOM
  useEffect(() => {
    setPrevData(prevDataRef.current)
  }, [data])

  useEffect(() => {
    if (!svgRef.current || size.width === 0) return

    const margin = { top: 20, right: 30, bottom: 40, left: 50 }
    const innerW = size.width - margin.left - margin.right
    const innerH = size.height - margin.top - margin.bottom

    const svg = d3.select(svgRef.current)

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

    const bars = g.selectAll<SVGRectElement, number>('rect.bar').data(data)

    bars
      .exit()
      .attr('fill', EXIT_COLOR)
      .transition()
      .duration(500)
      .attr('y', innerH)
      .attr('height', 0)
      .attr('opacity', 0)
      .remove()

    const enter = bars
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', (_, i) => i * (barWidth + gap))
      .attr('y', innerH)
      .attr('width', barWidth)
      .attr('height', 0)
      .attr('fill', ENTER_COLOR)
      .attr('rx', 4)

    enter
      .merge(bars)
      .transition()
      .duration(500)
      .attr('x', (_, i) => i * (barWidth + gap))
      .attr('y', (d) => yScale(d))
      .attr('width', barWidth)
      .attr('height', (d) => innerH - yScale(d))
      .attr('fill', UPDATE_COLOR)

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

    // Update prevDataRef after DOM is updated
    prevDataRef.current = [...data]
  }, [data, size.width, size.height])

  const btnClass =
    'px-3 py-1.5 bg-gray-700 text-gray-300 rounded text-sm hover:bg-gray-600'

  // Compute data join categories for the diagram
  const minLen = Math.min(data.length, prevData.length)
  const updateItems = data.slice(0, minLen)
  const enterItems = data.slice(minLen)
  const exitItems = prevData.slice(minLen)

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Selection & Data Join</h1>
      <p className="text-gray-400 mb-6">
        D3 selection patterns and data join: how <code className="text-gray-300">.data()</code> binds data to DOM elements, creating enter, update, and exit selections.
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

      {/* Data Join Diagram */}
      <div className="mb-6 bg-gray-800 rounded-lg p-5">
        <h3 className="text-sm font-semibold text-gray-300 mb-4">Data Join Diagram</h3>

        {/* Data row */}
        <div className="mb-1">
          <span className="text-xs text-gray-500 inline-block w-20">Data (new)</span>
          <div className="inline-flex gap-1.5 flex-wrap">
            {updateItems.map((d, i) => (
              <span
                key={`data-u-${i}`}
                className="inline-flex items-center justify-center w-10 h-8 rounded text-xs font-mono font-semibold border"
                style={{ backgroundColor: UPDATE_COLOR + '22', borderColor: UPDATE_COLOR, color: UPDATE_COLOR }}
              >
                {d}
              </span>
            ))}
            {enterItems.map((d, i) => (
              <span
                key={`data-e-${i}`}
                className="inline-flex items-center justify-center w-10 h-8 rounded text-xs font-mono font-semibold border"
                style={{ backgroundColor: ENTER_COLOR + '22', borderColor: ENTER_COLOR, color: ENTER_COLOR }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>

        {/* Arrows */}
        <div className="mb-1 ml-20">
          <div className="inline-flex gap-1.5">
            {updateItems.map((_, i) => (
              <span key={`arrow-u-${i}`} className="inline-flex items-center justify-center w-10 h-5 text-xs" style={{ color: UPDATE_COLOR }}>
                ↕
              </span>
            ))}
            {enterItems.map((_, i) => (
              <span key={`arrow-e-${i}`} className="inline-flex items-center justify-center w-10 h-5 text-xs" style={{ color: ENTER_COLOR }}>
                ↓
              </span>
            ))}
            {exitItems.map((_, i) => (
              <span key={`arrow-x-${i}`} className="inline-flex items-center justify-center w-10 h-5 text-xs" style={{ color: EXIT_COLOR }}>
                ✕
              </span>
            ))}
          </div>
        </div>

        {/* DOM row */}
        <div className="mb-4">
          <span className="text-xs text-gray-500 inline-block w-20">DOM (old)</span>
          <div className="inline-flex gap-1.5 flex-wrap">
            {prevData.slice(0, minLen).map((d, i) => (
              <span
                key={`dom-u-${i}`}
                className="inline-flex items-center justify-center w-10 h-8 rounded text-xs font-mono font-semibold border"
                style={{ backgroundColor: UPDATE_COLOR + '22', borderColor: UPDATE_COLOR, color: UPDATE_COLOR }}
              >
                {d}
              </span>
            ))}
            {exitItems.map((d, i) => (
              <span
                key={`dom-x-${i}`}
                className="inline-flex items-center justify-center w-10 h-8 rounded text-xs font-mono font-semibold border line-through opacity-60"
                style={{ backgroundColor: EXIT_COLOR + '22', borderColor: EXIT_COLOR, color: EXIT_COLOR }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>

        {/* Join status labels */}
        <div className="flex gap-4 text-xs ml-20">
          {updateItems.length > 0 && (
            <span style={{ color: UPDATE_COLOR }}>
              Update: {updateItems.length}
            </span>
          )}
          {enterItems.length > 0 && (
            <span style={{ color: ENTER_COLOR }}>
              Enter: {enterItems.length}
            </span>
          )}
          {exitItems.length > 0 && (
            <span style={{ color: EXIT_COLOR }}>
              Exit: {exitItems.length}
            </span>
          )}
          {updateItems.length === 0 && enterItems.length === 0 && exitItems.length === 0 && (
            <span className="text-gray-500">No data</span>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mb-6 flex items-center gap-6 text-sm">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: ENTER_COLOR }} />
          <span className="text-gray-300">Enter — new data, no DOM element yet</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: UPDATE_COLOR }} />
          <span className="text-gray-300">Update — data matched to existing DOM</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: EXIT_COLOR }} />
          <span className="text-gray-300">Exit — DOM element with no matching data</span>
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
