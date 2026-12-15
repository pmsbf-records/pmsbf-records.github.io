// Device-local state: liked releases and the crates the visitor builds.
// Everything is saved to localStorage so it survives a reload.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { EDITORIAL_PLAYLISTS, type Playlist } from '../content'
import { readJson, writeJson } from './storage'

type Store = {
  likes: string[]
  toggleLike: (id: string) => boolean
  playlists: Playlist[]
  allPlaylists: Playlist[]
  createPlaylist: (name: string, trackIds?: string[]) => Playlist
  renamePlaylist: (id: string, name: string) => void
  deletePlaylist: (id: string) => void
  addToPlaylist: (id: string, trackId: string) => boolean
  removeFromPlaylist: (id: string, trackId: string) => void
}

const Ctx = createContext<Store | null>(null)
const K = { likes: 'pmsbf.likes.v1', playlists: 'pmsbf.playlists.v1' }

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'crate'

export function StoreProvider({ children }: { children: ReactNode }) {
  const [likes, setLikes] = useState<string[]>(() => readJson(K.likes, []))
  const [playlists, setPlaylists] = useState<Playlist[]>(() => readJson(K.playlists, []))

  useEffect(() => writeJson(K.likes, likes), [likes])
  useEffect(() => writeJson(K.playlists, playlists), [playlists])

  const toggleLike = useCallback((id: string) => {
    const liked = !likes.includes(id)
    setLikes((l) => (liked ? [id, ...l.filter((x) => x !== id)] : l.filter((x) => x !== id)))
    return liked
  }, [likes])

  const createPlaylist = useCallback((name: string, trackIds: string[] = []) => {
    const base = 'my-' + slug(name)
    let id = base
    let n = 2
    const taken = new Set([...playlists.map((p) => p.id), ...EDITORIAL_PLAYLISTS.map((p) => p.id)])
    while (taken.has(id)) id = `${base}-${n++}`
    const p: Playlist = { id, name: name.trim(), description: '', trackIds, createdAt: new Date().toISOString() }
    setPlaylists((ps) => [p, ...ps])
    return p
  }, [playlists])

  const value = useMemo<Store>(
    () => ({
      likes,
      toggleLike,
      playlists,
      allPlaylists: [...playlists, ...EDITORIAL_PLAYLISTS],
      createPlaylist,
      renamePlaylist: (id, name) => setPlaylists((ps) => ps.map((p) => (p.id === id ? { ...p, name: name.trim() } : p))),
      deletePlaylist: (id) => setPlaylists((ps) => ps.filter((p) => p.id !== id)),
      addToPlaylist: (id, trackId) => {
        const p = playlists.find((x) => x.id === id)
        if (!p || p.trackIds.includes(trackId)) return false
        setPlaylists((ps) => ps.map((x) => (x.id === id ? { ...x, trackIds: [...x.trackIds, trackId] } : x)))
        return true
      },
      removeFromPlaylist: (id, trackId) => setPlaylists((ps) => ps.map((p) => (p.id === id ? { ...p, trackIds: p.trackIds.filter((t) => t !== trackId) } : p))),
    }),
    [likes, toggleLike, playlists, createPlaylist],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside StoreProvider')
  return s
}
