import './App.css'
import { Route, Routes } from 'react-router'

import Layout from './components/Layout'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'
import Favorites from './pages/Favorites'
import Album from './pages/Album'
import Artist from './pages/Artist'
import NotFound from './pages/NotFound'
import SearchNotFound from './pages/SearchNotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="search/*" element={<SearchNotFound />} />
        <Route path="preferiti" element={<Favorites />} />
        <Route path="album/:id" element={<Album />} />
        <Route path="artista/:nome" element={<Artist />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
