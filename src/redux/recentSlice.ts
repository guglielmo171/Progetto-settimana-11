import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Song } from '../types/deezer'

const initialState: Song[] = []

const recentSlice = createSlice({
  name: 'recent',
  initialState,
  reducers: {
    addRecent: (state, action: PayloadAction<Song>) => {
      const filtered = state.filter((s) => s.id !== action.payload.id)
      return [action.payload, ...filtered].slice(0, 10)
    },
  },
})

export const { addRecent } = recentSlice.actions
export default recentSlice.reducer
