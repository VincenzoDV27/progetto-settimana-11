import { describe, expect, it } from 'vitest'
import playerReducer, {
  cycleRepeat,
  playQueue,
  toggleShuffle,
  trackEnded,
} from '../store/playerSlice'
import { makeTracks } from './utils'

const tracks = makeTracks(5)
const start = (index: number) => playerReducer(undefined, playQueue(tracks, index))

describe('player', () => {
  it('a fine brano passa al successivo e si ferma in fondo alla coda', () => {
    const next = playerReducer(start(3), trackEnded())
    expect(next).toMatchObject({ currentIndex: 4, isPlaying: true })

    const end = playerReducer(next, trackEnded())
    expect(end).toMatchObject({ currentIndex: 4, isPlaying: false })
  })

  it('il loop ripete tutta la coda oppure un solo brano', () => {
    const all = playerReducer(start(4), cycleRepeat())
    expect(playerReducer(all, trackEnded())).toMatchObject({ currentIndex: 0, isPlaying: true })

    const one = playerReducer(all, cycleRepeat())
    const replayed = playerReducer(one, trackEnded())
    expect(replayed).toMatchObject({ currentIndex: 4, isPlaying: true })
    expect(replayed.playId).toBe(one.playId + 1)
  })

  it('lo shuffle non perde brani e spegnendolo torna l’ordine iniziale', () => {
    const playing = start(2)
    const shuffled = playerReducer(playing, toggleShuffle(playing.queue, playing.currentIndex))
    expect(shuffled.queue[shuffled.currentIndex]).toEqual(tracks[2])
    expect(shuffled.playId).toBe(playing.playId)
    expect(shuffled.queue.map((track) => track.id).toSorted()).toEqual([1, 2, 3, 4, 5])

    const restored = playerReducer(shuffled, toggleShuffle(shuffled.queue, shuffled.currentIndex))
    expect(restored.queue).toEqual(tracks)
    expect(restored.currentIndex).toBe(2)
  })
})
