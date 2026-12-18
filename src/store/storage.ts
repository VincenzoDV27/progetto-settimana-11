import type { LikedState } from './likedSlice'
import type { RecentState } from './recentSlice'
import type { Track } from '../types'

const STORAGE_KEY = 'epify'

export interface PersistedState {
  liked: LikedState
  recent: RecentState
}

function validTracks(tracks: Track[] | undefined): Track[] {
  return Array.isArray(tracks) ? tracks : []
}

export function loadState(): PersistedState | undefined {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return undefined

    // se i dati salvati sono rovinati si riparte dallo stato iniziale
    const state: Partial<PersistedState> | null = JSON.parse(saved)
    return {
      liked: { tracks: validTracks(state?.liked?.tracks) },
      recent: { tracks: validTracks(state?.recent?.tracks) },
    }
  } catch {
    return undefined
  }
}

export function saveState(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // memoria piena o bloccata: l'app continua a funzionare senza salvare
  }
}
