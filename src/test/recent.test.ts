import { describe, expect, it } from 'vitest'
import { trackStarted } from '../store/playerSlice'
import recentReducer, { type RecentState } from '../store/recentSlice'
import { makeTrack, makeTracks } from './utils'

const play = (ids: number[]) =>
  ids.reduce<RecentState>((state, id) => recentReducer(state, trackStarted(makeTrack(id))), {
    tracks: [],
  })

describe('riprodotti di recente', () => {
  it('riporta in cima un brano riascoltato, senza doppioni', () => {
    const { tracks } = play([1, 2, 1])
    expect(tracks.map((track) => track.id)).toEqual([1, 2])
  })

  it('tiene solo gli ultimi 12 brani', () => {
    const { tracks } = play(makeTracks(15).map((track) => track.id))
    expect(tracks).toHaveLength(12)
    expect(tracks[0].id).toBe(15)
    expect(tracks[11].id).toBe(4)
  })
})
