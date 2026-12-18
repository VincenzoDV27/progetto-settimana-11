import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { createStore } from '../store'
import { toggleLike } from '../store/likedSlice'
import { makeTrack, renderApp } from './utils'

describe('preferiti', () => {
  it('il cuore aggiunge il brano e aggiorna il badge', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ data: [makeTrack(1)] }))
    const store = renderApp('/search?q=prova')

    await userEvent.click(await screen.findByRole('button', { name: 'Preferito: Brano 1' }))

    expect(store.getState().liked.tracks).toEqual([makeTrack(1)])
    expect(screen.getByRole('link', { name: /^Preferiti\s*1$/ })).toBeInTheDocument()
  })

  it('il cuore toglie un brano già salvato', async () => {
    const store = createStore()
    store.dispatch(toggleLike(makeTrack(1)))
    renderApp('/preferiti', store)

    await userEvent.click(screen.getByRole('button', { name: 'Preferito: Brano 1' }))

    expect(store.getState().liked.tracks).toEqual([])
    expect(screen.getByText(/Non hai ancora preferiti/)).toBeInTheDocument()
  })

  it('Svuota azzera la lista solo dopo la conferma', async () => {
    const store = createStore()
    store.dispatch(toggleLike(makeTrack(1)))
    store.dispatch(toggleLike(makeTrack(2)))
    renderApp('/preferiti', store)

    await userEvent.click(screen.getByRole('button', { name: 'Svuota' }))
    expect(store.getState().liked.tracks).toHaveLength(2)

    const dialog = await screen.findByRole('dialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Svuota' }))
    expect(store.getState().liked.tracks).toEqual([])
  })
})
