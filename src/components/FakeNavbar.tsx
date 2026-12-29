import { useEffect, useState } from 'react'
import type { SyntheticEvent } from 'react'
import { Badge, Button, Form, FormControl, InputGroup } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import { FaSun, FaMoon, FaBars } from 'react-icons/fa'
import { toggleDarkMode } from '../redux/darkModeSlice'
import './FakeNavbar.css'

const noop = () => {}

function FakeNavbar({ onMenuClick = noop }: { onMenuClick?: () => void }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const darkMode = useSelector((s: RootState) => s.darkMode)
  const likedCount = useSelector((s: RootState) => s.liked.length)
  const [query, setQuery] = useState('')

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', darkMode ? 'dark' : 'light')
    try {
      localStorage.setItem('darkMode', JSON.stringify(darkMode))
    } catch {
      // ignora errori di storage
    }
  }, [darkMode])

  const onSearch = (e: SyntheticEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    void navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  const btnVariant = darkMode ? 'outline-light' : 'outline-dark'

  return (
    <header className="app-topbar">
      <Button
        variant={btnVariant}
        className="theme-toggle tb-mobile-only"
        aria-label="Apri menu"
        onClick={onMenuClick}
      >
        <FaBars />
      </Button>
      <nav className="tb-links">
        <span>Trending</span>
        <span>Podcast</span>
        <span>Moods and Genres</span>
        <span>New Releases</span>
        <span>Discover</span>
      </nav>
      <div className="tb-mobile-bar tb-mobile-only">
        <nav className="tb-mobile-links">
          <Link to="/">Home</Link>
          <Link to="/preferiti">
            Preferiti{' '}
            <Badge bg="secondary" pill>
              {likedCount}
            </Badge>
          </Link>
          <Link to="/search">Ricerca</Link>
        </nav>
        <Form onSubmit={onSearch} className="tb-mobile-search">
          <InputGroup size="sm">
            <FormControl
              placeholder="Cerca..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button type="submit" variant={btnVariant}>
              GO
            </Button>
          </InputGroup>
        </Form>
      </div>
      <Button
        variant={btnVariant}
        className="theme-toggle"
        aria-label={darkMode ? 'Passa al tema chiaro' : 'Passa al tema scuro'}
        onClick={() => dispatch(toggleDarkMode())}
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </Button>
    </header>
  )
}

export default FakeNavbar
