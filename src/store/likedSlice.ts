import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Track } from '../types'

export interface LikedState {
  tracks: Track[]
}

const initialState: LikedState = {
  tracks: [],
}

const likedSlice = createSlice({
  name: 'liked',
  initialState,
  reducers: {
    toggleLike: (state, action: PayloadAction<Track>) => {
      const index = state.tracks.findIndex((track) => track.id === action.payload.id)
      if (index === -1) state.tracks.push(action.payload)
      else state.tracks.splice(index, 1)
    },
    clearLiked: (state) => {
      state.tracks = []
    },
  },
  selectors: {
    selectLikedTracks: (state) => state.tracks,
    selectIsLiked: (state, id: number) => state.tracks.some((track) => track.id === id),
    selectLikedDuration: (state) =>
      state.tracks.reduce((total, track) => total + track.duration, 0),
  },
})

export const { toggleLike, clearLiked } = likedSlice.actions
export const { selectLikedTracks, selectIsLiked, selectLikedDuration } = likedSlice.selectors
export default likedSlice.reducer
