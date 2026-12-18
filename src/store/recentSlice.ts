import { createSlice } from '@reduxjs/toolkit'
import type { Track } from '../types'
import { trackStarted } from './playerSlice'

const MAX_RECENT = 12

export interface RecentState {
  tracks: Track[]
}

const initialState: RecentState = {
  tracks: [],
}

const recentSlice = createSlice({
  name: 'recent',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(trackStarted, (state, action) => {
      // se è già in cima, per esempio dopo una pausa, non cambia nulla
      if (state.tracks[0]?.id === action.payload.id) return
      const others = state.tracks.filter((track) => track.id !== action.payload.id)
      state.tracks = [action.payload, ...others].slice(0, MAX_RECENT)
    })
  },
  selectors: {
    selectRecentTracks: (state) => state.tracks,
  },
})

export const { selectRecentTracks } = recentSlice.selectors
export default recentSlice.reducer
