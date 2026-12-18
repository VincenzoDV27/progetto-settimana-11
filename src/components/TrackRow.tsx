import { Button, ListGroup } from 'react-bootstrap'
import { PauseFill, PlayFill } from 'react-bootstrap-icons'
import { usePlayToggle } from '../hooks/usePlayToggle'
import type { Track } from '../types'
import { formatDuration } from '../utils'
import LikeButton from './LikeButton'

interface TrackRowProps {
  track: Track
  position: number
  onPlay: () => void
}

function TrackRow({ track, position, onPlay }: TrackRowProps) {
  const { isCurrent, isPlaying, toggle } = usePlayToggle(track, onPlay)

  return (
    <ListGroup.Item as="li" className="d-flex align-items-center gap-2 bg-transparent px-0">
      <span className="app-track-number text-end text-body-secondary">{position}</span>
      <Button
        variant="link"
        className="d-none d-lg-inline-flex p-1 fs-5 lh-1 text-body"
        aria-label={`${isPlaying ? 'Pausa' : 'Riproduci'}: ${track.title}`}
        onClick={toggle}
      >
        {isPlaying ? <PauseFill aria-hidden="true" /> : <PlayFill aria-hidden="true" />}
      </Button>
      <Button
        variant="link"
        className={`flex-grow-1 p-1 text-start text-truncate text-body text-decoration-none ${
          isCurrent ? 'fw-bold' : ''
        }`}
        title={track.title}
        onClick={toggle}
      >
        {track.title}
      </Button>
      <span className="small text-body-secondary">{formatDuration(track.duration)}</span>
      <LikeButton track={track} />
    </ListGroup.Item>
  )
}

export default TrackRow
