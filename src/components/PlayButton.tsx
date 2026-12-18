import { Button } from 'react-bootstrap'
import { PauseFill, PlayFill } from 'react-bootstrap-icons'
import { usePlayToggle } from '../hooks/usePlayToggle'
import type { Track } from '../types'

interface PlayButtonProps {
  track: Track
  className?: string
  onPlay: () => void
}

function PlayButton({ track, className = '', onPlay }: PlayButtonProps) {
  const { isPlaying, toggle } = usePlayToggle(track, onPlay)

  return (
    <Button
      variant="warning"
      className={`rounded-3 px-2 py-1 fs-5 lh-1 ${className}`}
      aria-label={`${isPlaying ? 'Pausa' : 'Riproduci'}: ${track.title}`}
      onClick={toggle}
    >
      {isPlaying ? <PauseFill aria-hidden="true" /> : <PlayFill aria-hidden="true" />}
    </Button>
  )
}

export default PlayButton
