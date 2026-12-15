import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { PlayerBar } from './components/PlayerBar'
import { ToastProvider } from './components/Toast'
import { usePlayer } from './lib/player'
import { StoreProvider } from './lib/store'
import { About } from './pages/About'
import { Demos } from './pages/Demos'
import { Faq } from './pages/Faq'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { PlaylistDetail } from './pages/PlaylistDetail'
import { Playlists } from './pages/Playlists'
import { Roster } from './pages/Roster'
import { TrackDetail } from './pages/TrackDetail'
import { Tracks } from './pages/Tracks'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main id="main" key={location.pathname} tabIndex={-1} className="flex-1 focus:outline-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}>
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="music" element={<Tracks />} />
          <Route path="music/:id" element={<TrackDetail />} />
          <Route path="crates" element={<Playlists />} />
          <Route path="crates/:id" element={<PlaylistDetail />} />
          <Route path="roster" element={<Roster />} />
          <Route path="roster/:id" element={<Roster />} />
          <Route path="about" element={<About />} />
          <Route path="faq" element={<Faq />} />
          <Route path="demos" element={<Demos />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

/** Keeps the page clear of the fixed player bar. */
function PlayerSpacer() {
  const { trackId } = usePlayer()
  return trackId ? <div aria-hidden className="h-32 lg:h-20" /> : null
}

export function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <StoreProvider>
          <ToastProvider>
            <ScrollManager />
            <a href="#main" className="sr-only z-[100] rounded-full bg-ink px-4 py-2.5 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
              Skip to content
            </a>
            <Nav />
            <div className="flex min-h-svh flex-col">
              <Pages />
              <Footer />
              <PlayerSpacer />
            </div>
            <PlayerBar />
          </ToastProvider>
        </StoreProvider>
      </MotionConfig>
    </BrowserRouter>
  )
}
