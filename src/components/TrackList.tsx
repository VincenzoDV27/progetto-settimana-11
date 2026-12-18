import { ListGroup } from 'react-bootstrap'
import { useAppDispatch } from '../store'
import { playQueue } from '../store/playerSlice'
import type { Track } from '../types'
import TrackRow from './TrackRow'

interface TrackListProps {
  tracks: Track[]
}

function TrackList({ tracks }: TrackListProps) {
  const dispatch = useAppDispatch()

  return (
    <ListGroup as="ol" variant="flush">
      {tracks.map((track, index) => (
        <TrackRow
          key={track.id}
          track={track}
          position={index + 1}
          onPlay={() => dispatch(playQueue(tracks, index))}
        />
      ))}
    </ListGroup>
  )
}

export default TrackList
