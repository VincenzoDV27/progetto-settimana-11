import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { makeTrack, renderApp } from './utils'

describe('ricerca', () => {
  it('il form porta su /search?q= e mostra i risultati', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(Response.json({ data: [makeTrack(1)] }))
    renderApp('/preferiti')

    await userEvent.type(screen.getByRole('searchbox'), 'pink floyd{Enter}')

    expect(await screen.findByRole('heading', { name: 'Brano 1' })).toBeInTheDocument()
    expect(new URLSearchParams(window.location.search).get('q')).toBe('pink floyd')
    expect(fetchSpy.mock.calls[0][0]).toContain('/search?q=pink%20floyd')
  })

  it('mostra un messaggio se l’API non risponde', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Rete assente'))
    renderApp('/search?q=prova')

    expect(await screen.findByRole('alert')).toHaveTextContent('La ricerca non è riuscita')
  })
})
