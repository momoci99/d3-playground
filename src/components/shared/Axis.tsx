import { useRef, useEffect } from 'react'
import * as d3 from 'd3'
import type { AxisDomain, AxisScale } from 'd3'
import { AXIS_COLOR } from '../../constants/colors'

interface AxisProps<Domain extends AxisDomain> {
  orient: 'bottom' | 'left'
  scale: AxisScale<Domain>
  transform?: string
  tickCount?: number
}

export default function Axis<Domain extends AxisDomain>({
  orient,
  scale,
  transform,
  tickCount,
}: AxisProps<Domain>) {
  const ref = useRef<SVGGElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const axisGenerator =
      orient === 'bottom' ? d3.axisBottom(scale) : d3.axisLeft(scale)
    if (tickCount) axisGenerator.ticks(tickCount)

    const g = d3.select(ref.current)
    g.call(axisGenerator)
    g.selectAll('text').attr('fill', AXIS_COLOR).attr('font-size', '12px')
    g.selectAll('line').attr('stroke', AXIS_COLOR)
    g.selectAll('path').attr('stroke', AXIS_COLOR)
  }, [orient, scale, tickCount])

  return <g ref={ref} transform={transform} />
}
