import { configureStore } from '@reduxjs/toolkit'
import likedReducer from './likedSlice'
import recentReducer from './recentSlice'
import darkModeReducer from './darkModeSlice'
import playerReducer from './playerSlice'
import songApi from './songapi'
import type { Song } from '../types/deezer'

const isSong = (value: unknown): value is Song =>
  typeof value === 'object' &&
  value !== null &&
  'id' in value &&
  typeof value.id === 'number' &&
  'title' in value &&
  typeof value.title === 'string' &&
  'duration' in value &&
  typeof value.duration === 'number'

const loadArray = (key: string): Song[] => {
  try {
    const raw = localStorage.getItem(key)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    if (!Array.isArray(parsed)) return []

    return parsed.filter(isSong)
  } catch {
    return []
  }
}

const loadState = () => ({
  liked: loadArray('liked'),
  recent: loadArray('recent'),
})

const saveKey = (key: string, value: Song[]) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignora errori di storage
  }
}

export const store = configureStore({
  reducer: {
    liked: likedReducer,
    recent: recentReducer,
    darkMode: darkModeReducer,
    player: playerReducer,
    [songApi.reducerPath]: songApi.reducer,
  },
  preloadedState: loadState(),
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(songApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>

let prevLiked = store.getState().liked
let prevRecent = store.getState().recent

store.subscribe(() => {
  const { liked, recent } = store.getState()
  if (liked !== prevLiked) {
    prevLiked = liked
    saveKey('liked', liked)
  }
  if (recent !== prevRecent) {
    prevRecent = recent
    saveKey('recent', recent)
  }
})
