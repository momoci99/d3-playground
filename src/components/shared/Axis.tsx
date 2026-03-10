import { useRef, useEffect } from 'react'
import * as d3 from 'd3'
import type { AxisDomain, AxisScale } from 'd3'
import { AXIS_COLOR } from '../../constants/colors'

interface AxisProps<Domain extends AxisDomain> {
  orient: 'top' | 'right' | 'bottom' | 'left'
  scale: AxisScale<Domain>
  transform?: string
  tickCount?: number
  tickFormat?: (domainValue: Domain, index: number) => string
  tickValues?: Domain[]
}

const axisGenerators = {
  top: d3.axisTop,
  right: d3.axisRight,
  bottom: d3.axisBottom,
  left: d3.axisLeft,
} as const

export default function Axis<Domain extends AxisDomain>({
  orient,
  scale,
  transform,
  tickCount,
  tickFormat,
  tickValues,
}: AxisProps<Domain>) {
  const ref = useRef<SVGGElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const axisGenerator = axisGenerators[orient](scale)
    if (tickCount) axisGenerator.ticks(tickCount)
    if (tickFormat) axisGenerator.tickFormat(tickFormat)
    if (tickValues) axisGenerator.tickValues(tickValues)

    const g = d3.select(ref.current)
    g.call(axisGenerator)
    g.selectAll('text').attr('fill', AXIS_COLOR).attr('font-size', '12px')
    g.selectAll('line').attr('stroke', AXIS_COLOR)
    g.selectAll('path').attr('stroke', AXIS_COLOR)
  }, [orient, scale, tickCount, tickFormat, tickValues])

  return <g ref={ref} transform={transform} />
}
