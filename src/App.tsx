import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Album from './pages/Album'
import Artist from './pages/Artist'
import Favorites from './pages/Favorites'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import SearchResults from './pages/SearchResults'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<SearchResults />} />
          <Route path="preferiti" element={<Favorites />} />
          <Route path="artista/:nome" element={<Artist />} />
          <Route path="album/:id" element={<Album />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
