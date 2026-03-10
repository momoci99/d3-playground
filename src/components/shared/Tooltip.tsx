import type { ReactNode } from 'react'

interface TooltipProps {
  x: number
  y: number
  visible: boolean
  children: ReactNode
}

export default function Tooltip({ x, y, visible, children }: TooltipProps) {
  if (!visible) return null

  return (
    <div
      className="absolute z-10 px-3 py-2 text-sm text-gray-200 bg-gray-800 border border-gray-600 rounded shadow-lg pointer-events-none whitespace-nowrap"
      style={{
        left: x,
        top: y,
        transform: 'translate(-50%, -110%)',
      }}
    >
      {children}
    </div>
  )
}
