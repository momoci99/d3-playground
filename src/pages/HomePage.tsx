import { Link } from 'react-router'

export default function HomePage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold text-white mb-4">D3 Playground</h1>
      <p className="text-gray-400 mb-8">
        Interactive D3.js visualization examples built with React and TypeScript.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/basic/bar"
          className="block p-6 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <h2 className="text-lg font-semibold text-white">Basic Charts</h2>
          <p className="text-gray-400 text-sm mt-2">
            Bar, Line, Area, Pie, Scatter
          </p>
        </Link>
        <Link
          to="/advanced/treemap"
          className="block p-6 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <h2 className="text-lg font-semibold text-white">Advanced Charts</h2>
          <p className="text-gray-400 text-sm mt-2">
            Treemap, Force Graph, Sankey, Heatmap
          </p>
        </Link>
        <Link
          to="/concepts/scale"
          className="block p-6 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
        >
          <h2 className="text-lg font-semibold text-white">D3 Concepts</h2>
          <p className="text-gray-400 text-sm mt-2">
            Scale, Axis, Transition, Selection
          </p>
        </Link>
      </div>
    </div>
  )
}
