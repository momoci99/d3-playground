import { createBrowserRouter } from 'react-router'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import BarChartPage from './pages/basic/BarChartPage'
import LineChartPage from './pages/basic/LineChartPage'
import AreaChartPage from './pages/basic/AreaChartPage'
import PieChartPage from './pages/basic/PieChartPage'
import ScatterPlotPage from './pages/basic/ScatterPlotPage'
import TreemapPage from './pages/advanced/TreemapPage'
import ForceGraphPage from './pages/advanced/ForceGraphPage'
import SankeyPage from './pages/advanced/SankeyPage'
import HeatmapPage from './pages/advanced/HeatmapPage'
import ScalePage from './pages/concepts/ScalePage'
import AxisPage from './pages/concepts/AxisPage'
import TransitionPage from './pages/concepts/TransitionPage'
import SelectionPage from './pages/concepts/SelectionPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'basic/bar', element: <BarChartPage /> },
      { path: 'basic/line', element: <LineChartPage /> },
      { path: 'basic/area', element: <AreaChartPage /> },
      { path: 'basic/pie', element: <PieChartPage /> },
      { path: 'basic/scatter', element: <ScatterPlotPage /> },
      { path: 'advanced/treemap', element: <TreemapPage /> },
      { path: 'advanced/force-graph', element: <ForceGraphPage /> },
      { path: 'advanced/sankey', element: <SankeyPage /> },
      { path: 'advanced/heatmap', element: <HeatmapPage /> },
      { path: 'concepts/scale', element: <ScalePage /> },
      { path: 'concepts/axis', element: <AxisPage /> },
      { path: 'concepts/transition', element: <TransitionPage /> },
      { path: 'concepts/selection', element: <SelectionPage /> },
    ],
  },
])
