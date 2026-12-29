import { useState } from 'react'
import type { SyntheticEvent } from 'react'
import { Badge, Button, Form, FormControl, InputGroup, Offcanvas } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router'
import { useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import { FaHeadphones, FaHome, FaHeart } from 'react-icons/fa'
import './Sidebar.css'

const noop = () => {}

function Sidebar({ show = false, onHide = noop }: { show?: boolean; onHide?: () => void }) {
  const navigate = useNavigate()
  const darkMode = useSelector((s: RootState) => s.darkMode)
  const likedCount = useSelector((s: RootState) => s.liked.length)
  const [searchParams, setSearchParams] = useState('')
  const onSubmit = (e: SyntheticEvent) => {
    e.preventDefault()
    const q = searchParams.trim()
    if (!q) return
    void navigate(`/search?q=${encodeURIComponent(q)}`)
    onHide()
  }
  const content = (
    <>
      <Link to="/" className="sb-logo" onClick={onHide}>
        <FaHeadphones size={30} /> Spoticode
      </Link>
      <Link to="/" className="sb-link" onClick={onHide}>
        <FaHome size={20} /> Home
      </Link>
      <Link to="/preferiti" className="sb-link" onClick={onHide}>
        <FaHeart size={20} /> Preferiti
        <Badge bg="secondary" pill className="ms-auto">
          {likedCount}
        </Badge>
      </Link>
      <Form onSubmit={onSubmit} className="sb-search">
        <InputGroup size="sm">
          <FormControl
            placeholder="Cerca brani o artisti..."
            value={searchParams}
            onChange={(e) => setSearchParams(e.target.value)}
          />
          <Button type="submit" variant="outline-secondary">
            GO
          </Button>
        </InputGroup>
      </Form>
    </>
  )
  return (
    <>
      <aside className="app-sidebar">{content}</aside>
      <Offcanvas show={show} onHide={onHide} className="sb-offcanvas sb-mobile-only">
        <Offcanvas.Header closeButton closeVariant={darkMode ? 'white' : undefined} />
        <Offcanvas.Body className="d-flex flex-column gap-3">{content}</Offcanvas.Body>
      </Offcanvas>
    </>
  )
}

export default Sidebar
