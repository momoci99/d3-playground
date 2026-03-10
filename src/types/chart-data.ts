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
