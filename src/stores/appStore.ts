import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import type { AppState } from '@/types'

const initialState = {
  isLoading: false,
  error: null,
}

export const useAppStore = create<AppState>()(
  immer((set) => ({
    ...initialState,

    setLoading: (loading) =>
      set((state) => {
        state.isLoading = loading
      }),

    setError: (error) =>
      set((state) => {
        state.error = error
      }),

    reset: () =>
      set((state) => {
        state.isLoading = initialState.isLoading
        state.error = initialState.error
      }),
  }))
)
