import { Button } from 'react-bootstrap'
import { Heart, HeartFill } from 'react-bootstrap-icons'
import { useAppDispatch, useAppSelector } from '../store'
import { selectIsLiked, toggleLike } from '../store/likedSlice'
import type { Track } from '../types'

interface LikeButtonProps {
  track: Track
}

function LikeButton({ track }: LikeButtonProps) {
  const dispatch = useAppDispatch()
  const liked = useAppSelector((state) => selectIsLiked(state, track.id))

  return (
    <Button
      variant="link"
      className={`p-1 lh-1 ${liked ? 'app-accent' : 'text-body-secondary'}`}
      aria-pressed={liked}
      aria-label={`Preferito: ${track.title}`}
      onClick={() => dispatch(toggleLike(track))}
    >
      {liked ? <HeartFill aria-hidden="true" /> : <Heart aria-hidden="true" />}
    </Button>
  )
}

export default LikeButton
