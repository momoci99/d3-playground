import { useRef, useState, useEffect, useCallback, type ReactNode } from 'react'

interface ChartContainerProps {
  children: (width: number, height: number) => ReactNode
  aspectRatio?: number
  minHeight?: number
  className?: string
}

export default function ChartContainer({
  children,
  aspectRatio,
  minHeight = 400,
  className = '',
}: ChartContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  const updateDimensions = useCallback(() => {
    if (!containerRef.current) return
    const { width } = containerRef.current.getBoundingClientRect()
    const height = aspectRatio ? width / aspectRatio : minHeight
    setDimensions({ width, height })
  }, [aspectRatio, minHeight])

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new ResizeObserver(() => {
      updateDimensions()
    })

    observer.observe(element)
    updateDimensions()

    return () => observer.disconnect()
  }, [updateDimensions])

  return (
    <div
      ref={containerRef}
      className={`w-full bg-gray-800 rounded-lg overflow-hidden ${className}`}
      style={{ minHeight }}
    >
      {dimensions.width > 0 && children(dimensions.width, dimensions.height)}
    </div>
  )
}
