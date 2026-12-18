import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { searchTracks } from '../api'
import type { Status, Track } from '../types'

export const SECTIONS = ['Pop', 'Rock', 'Jazz'] as const
export type SectionName = (typeof SECTIONS)[number]

interface Section {
  tracks: Track[]
  status: Status
}

type HomeState = Record<SectionName, Section>

const initialState: HomeState = {
  Pop: { tracks: [], status: 'idle' },
  Rock: { tracks: [], status: 'idle' },
  Jazz: { tracks: [], status: 'idle' },
}

export const fetchSection = createAsyncThunk(
  'home/fetchSection',
  (name: SectionName) => searchTracks(name),
  {
    // tornando sulla Home non riscarica una sezione già pronta o in arrivo
    condition: (name, { getState }) => {
      const { status } = (getState() as { home: HomeState }).home[name]
      return status === 'idle' || status === 'failed'
    },
  },
)

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSection.pending, (state, action) => {
        state[action.meta.arg].status = 'loading'
      })
      .addCase(fetchSection.fulfilled, (state, action) => {
        state[action.meta.arg] = { tracks: action.payload.slice(0, 6), status: 'succeeded' }
      })
      .addCase(fetchSection.rejected, (state, action) => {
        state[action.meta.arg].status = 'failed'
      })
  },
})

export default homeSlice.reducer
