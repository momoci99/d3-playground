import ChartContainer from '../../components/shared/ChartContainer'

export default function ForceGraphPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Force-Directed Graph</h1>
      <p className="text-gray-400 mb-6">
        A force-directed graph using D3 force simulation.
      </p>
      <ChartContainer>
        {(width, height) => (
          <svg width={width} height={height}>
            <text
              x={width / 2}
              y={height / 2}
              textAnchor="middle"
              fill="#6b7280"
              fontSize={14}
            >
              Force-Directed Graph — {Math.round(width)} × {Math.round(height)}
            </text>
          </svg>
        )}
      </ChartContainer>
    </div>
  )
}
