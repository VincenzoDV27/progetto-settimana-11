import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import App from '../App'
import ThemeProvider from '../context/ThemeProvider'
import { createStore } from '../store'
import type { Track } from '../types'

export function makeTrack(id: number): Track {
  return {
    id,
    title: `Brano ${id}`,
    duration: 60,
    preview: `https://example.test/${id}.mp3`,
    artist: { id: 1, name: 'Artista di prova' },
    album: { id: 1, title: 'Album di prova', cover_medium: 'https://example.test/cover.jpg' },
  }
}

export function makeTracks(count: number): Track[] {
  return Array.from({ length: count }, (_, index) => makeTrack(index + 1))
}

export function renderApp(path: string, store = createStore()) {
  window.history.pushState({}, '', path)
  render(
    <Provider store={store}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Provider>,
  )
  return store
}
