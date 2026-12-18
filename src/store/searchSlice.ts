import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { searchTracks } from '../api'
import type { Status, Track } from '../types'

interface SearchState {
  results: Track[]
  status: Status
  requestId: string | null
}

const initialState: SearchState = {
  results: [],
  status: 'idle',
  requestId: null,
}

export const searchSongs = createAsyncThunk(
  'search/searchSongs',
  (query: string, { signal }) => searchTracks(query, signal),
)

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchSongs.pending, (state, action) => {
        state.results = []
        state.status = 'loading'
        state.requestId = action.meta.requestId
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        if (state.requestId !== action.meta.requestId) return
        state.results = action.payload
        state.status = 'succeeded'
      })
      .addCase(searchSongs.rejected, (state, action) => {
        // una ricerca annullata non è un errore da mostrare
        if (state.requestId !== action.meta.requestId || action.meta.aborted) return
        state.status = 'failed'
      })
  },
})

export default searchSlice.reducer
