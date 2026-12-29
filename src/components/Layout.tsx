import { useState } from 'react'
import { Outlet } from 'react-router'
import { useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import Sidebar from './Sidebar'
import FakeNavbar from './FakeNavbar'
import Player from './Player'
import './Layout.css'

function Layout() {
  const [showMenu, setShowMenu] = useState(false)
  const hasSong = useSelector((s: RootState) => Boolean(s.player.queue[s.player.index]))
  return (
    <>
      <Sidebar show={showMenu} onHide={() => setShowMenu(false)} />
      <FakeNavbar onMenuClick={() => setShowMenu(true)} />
      <main className={`app-main${hasSong ? ' has-player' : ''}`}>
        <Outlet />
      </main>
      {hasSong && <Player />}
    </>
  )
}

export default Layout
