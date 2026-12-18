import { createAction, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Track } from '../types'

export type RepeatMode = 'off' | 'all' | 'one'

export interface PlayerState {
  queue: Track[] // ordine di riproduzione
  originalQueue: Track[] // ordine di partenza, per quando si spegne lo shuffle
  currentIndex: number
  playId: number // cambia ogni volta che un brano parte da capo
  isPlaying: boolean
  failed: boolean
  shuffle: boolean
  repeat: RepeatMode
}

// inviata quando l'audio parte davvero
export const trackStarted = createAction<Track>('player/trackStarted')

interface PlayQueuePayload {
  tracks: Track[]
  shuffled: Track[]
  index: number
}

const initialState: PlayerState = {
  queue: [],
  originalQueue: [],
  currentIndex: 0,
  playId: 0,
  isPlaying: false,
  failed: false,
  shuffle: false,
  repeat: 'off',
}

const NEXT_REPEAT: Record<RepeatMode, RepeatMode> = { off: 'all', all: 'one', one: 'off' }

// mescola la lista tenendo per primo il brano scelto
function shuffleFrom(tracks: Track[], index: number): Track[] {
  const rest = tracks.filter((_, position) => position !== index)
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[rest[i], rest[j]] = [rest[j], rest[i]]
  }
  return [tracks[index], ...rest]
}

function startAt(state: PlayerState, index: number) {
  state.currentIndex = index
  state.playId += 1
  state.isPlaying = true
  state.failed = false
}

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    // il caso va calcolato in prepare: i reducer devono restare puri
    playQueue: {
      prepare: (tracks: Track[], index = 0) => ({
        payload: { tracks, index, shuffled: shuffleFrom(tracks, index) },
      }),
      reducer: (state, action: PayloadAction<PlayQueuePayload>) => {
        const { tracks, shuffled, index } = action.payload
        if (tracks.length === 0) return
        state.originalQueue = tracks
        state.queue = state.shuffle ? shuffled : tracks
        startAt(state, state.shuffle ? 0 : index)
      },
    },
    toggleShuffle: {
      prepare: (queue: Track[], currentIndex: number) => ({
        payload: queue.length > 0 ? shuffleFrom(queue, currentIndex) : [],
      }),
      reducer: (state, action: PayloadAction<Track[]>) => {
        const currentId = state.queue[state.currentIndex]?.id
        state.shuffle = !state.shuffle
        state.queue = state.shuffle ? action.payload : state.originalQueue
        state.currentIndex = Math.max(
          0,
          state.queue.findIndex((track) => track.id === currentId),
        )
      },
    },
    cycleRepeat: (state) => {
      state.repeat = NEXT_REPEAT[state.repeat]
    },
    togglePlay: (state) => {
      if (state.queue.length === 0) return
      if (state.failed) startAt(state, state.currentIndex)
      else state.isPlaying = !state.isPlaying
    },
    setPlaying: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload
    },
    playbackFailed: (state) => {
      state.isPlaying = false
      state.failed = true
    },
    nextTrack: (state) => {
      if (state.currentIndex < state.queue.length - 1) startAt(state, state.currentIndex + 1)
      else if (state.repeat === 'all') startAt(state, 0)
    },
    previousTrack: (state) => {
      if (state.queue.length > 0) startAt(state, Math.max(0, state.currentIndex - 1))
    },
    trackEnded: (state) => {
      if (state.repeat === 'one') startAt(state, state.currentIndex)
      else if (state.currentIndex < state.queue.length - 1) startAt(state, state.currentIndex + 1)
      else if (state.repeat === 'all') startAt(state, 0)
      else state.isPlaying = false
    },
  },
  selectors: {
    selectPlayer: (state) => state,
    selectCurrentTrack: (state): Track | undefined => state.queue[state.currentIndex],
  },
})

export const {
  playQueue,
  toggleShuffle,
  cycleRepeat,
  togglePlay,
  setPlaying,
  playbackFailed,
  nextTrack,
  previousTrack,
  trackEnded,
} = playerSlice.actions
export const { selectPlayer, selectCurrentTrack } = playerSlice.selectors
export default playerSlice.reducer
