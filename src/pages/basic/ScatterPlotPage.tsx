import ChartContainer from '../../components/shared/ChartContainer'

export default function ScatterPlotPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Scatter Plot</h1>
      <p className="text-gray-400 mb-6">
        A scatter plot using D3 scales with circle elements.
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
              Scatter Plot — {Math.round(width)} × {Math.round(height)}
            </text>
          </svg>
        )}
      </ChartContainer>
    </div>
  )
}
