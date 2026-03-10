export const DEFAULT_MARGIN = {
  top: 20,
  right: 30,
  bottom: 40,
  left: 50,
} as const

export interface Margin {
  top: number
  right: number
  bottom: number
  left: number
}
