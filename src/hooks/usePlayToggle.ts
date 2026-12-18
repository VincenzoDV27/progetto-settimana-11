import { useAppDispatch, useAppSelector } from '../store'
import { selectCurrentTrack, selectPlayer, togglePlay } from '../store/playerSlice'
import type { Track } from '../types'

interface PlayToggle {
  isCurrent: boolean
  isPlaying: boolean
  toggle: () => void
}

// se il brano è già nel player mette in pausa o riprende, altrimenti lo avvia
export function usePlayToggle(track: Track, onPlay: () => void): PlayToggle {
  const dispatch = useAppDispatch()
  const isCurrent = useAppSelector((state) => selectCurrentTrack(state)?.id === track.id)
  const isPlaying = useAppSelector((state) => selectPlayer(state).isPlaying) && isCurrent

  const toggle = () => {
    if (isCurrent) dispatch(togglePlay())
    else onPlay()
  }

  return { isCurrent, isPlaying, toggle }
}
