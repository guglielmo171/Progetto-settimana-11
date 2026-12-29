import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Song } from '../types/deezer'

const initialState: Song[] = []

const likedSlice = createSlice({
  name: 'liked',
  initialState,
  reducers: {
    togglePreferiti: (state, action: PayloadAction<Song>) => {
      const i = state.findIndex((s) => s.id === action.payload.id)
      if (i === -1) state.push(action.payload)
      else state.splice(i, 1)
    },
    clearPreferiti: () => [],
  },
})
export const { togglePreferiti, clearPreferiti } = likedSlice.actions
export default likedSlice.reducer
