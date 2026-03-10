import { NavLink } from 'react-router'

interface NavItem {
  label: string
  path: string
}

interface NavCategory {
  title: string
  items: NavItem[]
}

const navigation: NavCategory[] = [
  {
    title: 'Basic Charts',
    items: [
      { label: 'Bar Chart', path: '/basic/bar' },
      { label: 'Line Chart', path: '/basic/line' },
      { label: 'Area Chart', path: '/basic/area' },
      { label: 'Pie / Donut', path: '/basic/pie' },
      { label: 'Scatter Plot', path: '/basic/scatter' },
    ],
  },
  {
    title: 'Advanced Charts',
    items: [
      { label: 'Treemap', path: '/advanced/treemap' },
      { label: 'Force Graph', path: '/advanced/force-graph' },
      { label: 'Sankey Diagram', path: '/advanced/sankey' },
      { label: 'Heatmap', path: '/advanced/heatmap' },
    ],
  },
  {
    title: 'D3 Concepts',
    items: [
      { label: 'Scale', path: '/concepts/scale' },
      { label: 'Axis', path: '/concepts/axis' },
      { label: 'Transition', path: '/concepts/transition' },
      { label: 'Selection', path: '/concepts/selection' },
    ],
  },
]

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-gray-900 text-gray-100 overflow-y-auto flex-shrink-0 border-r border-gray-700">
      <div className="p-4">
        <NavLink to="/" className="text-xl font-bold text-white">
          D3 Playground
        </NavLink>
      </div>
      <nav className="mt-4">
        {navigation.map((category) => (
          <div key={category.title} className="mb-4">
            <h3 className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {category.title}
            </h3>
            <ul className="mt-2 space-y-1">
              {category.items.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block px-4 py-2 text-sm transition-colors ${
                        isActive
                          ? 'bg-gray-800 text-white border-l-2 border-blue-500'
                          : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
