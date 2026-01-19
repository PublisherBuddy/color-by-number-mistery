// App-wide type definitions

export interface AppState {
  // UI State
  isLoading: boolean
  error: string | null

  // Actions
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  reset: () => void
}

// Placeholder types for future implementation
export interface ColorCell {
  id: number
  x: number
  y: number
  colorIndex: number
  isFilled: boolean
}

export interface ColorPalette {
  id: number
  colors: string[]
  name: string
}

export interface Project {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
  cells: ColorCell[]
  palette: ColorPalette
}
