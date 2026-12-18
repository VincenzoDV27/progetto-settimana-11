import { describe, expect, it } from 'vitest'
import { createStore } from '../store'
import { toggleLike } from '../store/likedSlice'
import { makeTrack } from './utils'

describe('salvataggio', () => {
  it('ritrova i preferiti al riavvio e riparte da zero se i dati sono rovinati', () => {
    createStore().dispatch(toggleLike(makeTrack(1)))
    expect(createStore().getState().liked.tracks).toEqual([makeTrack(1)])

    localStorage.setItem('epify', '{rovinato')
    expect(createStore().getState().liked.tracks).toEqual([])
  })
})
