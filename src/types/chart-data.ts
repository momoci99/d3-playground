export interface BarDataPoint {
  category: string
  value: number
}

export interface TimeSeriesPoint {
  date: string
  value: number
}

export interface PieDataPoint {
  label: string
  value: number
}

export interface ScatterDataPoint {
  x: number
  y: number
  label: string
}

export interface TreemapNode {
  name: string
  value?: number
  children?: TreemapNode[]
}

export interface ForceNode {
  id: string
  group: number
}

export interface ForceLink {
  source: string
  target: string
  value: number
}

export interface ForceGraphData {
  nodes: ForceNode[]
  links: ForceLink[]
}

export interface SankeyNode {
  name: string
}

export interface SankeyLink {
  source: number
  target: number
  value: number
}

export interface SankeyData {
  nodes: SankeyNode[]
  links: SankeyLink[]
}

export interface HeatmapDataPoint {
  row: string
  col: string
  value: number
}
