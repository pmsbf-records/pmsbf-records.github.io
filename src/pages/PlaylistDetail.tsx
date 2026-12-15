import { ArrowLeft, Copy, ListMusic, Pencil, Play, Shuffle, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'

import { getTrack, player } from '../audio/player'
import { Button, ButtonLink, IconButton } from '../components/Button'
import { Container, EmptyState } from '../components/Layout'
import { Modal } from '../components/Overlay'
import { Mosaic } from '../components/PlaylistCard'
import { useToast } from '../components/Toast'
import { CreatePlaylistModal } from '../components/TrackActions'
import { TrackRow } from '../components/TrackRow'
import { NOT_FOUND, PLAYLISTS_PAGE, type Playlist, type Track } from '../content'
import { formatTime } from '../lib/player'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function PlaylistDetail() {
  const { id } = useParams()
  const { allPlaylists, likes, renamePlaylist, deletePlaylist, removeFromPlaylist, createPlaylist, toggleLike } = useStore()
  const navigate = useNavigate()
  const toast = useToast()
  const [renaming, setRenaming] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const liked = id === 'liked'
  const playlist: Playlist | undefined = liked ? { id: 'liked', name: PLAYLISTS_PAGE.favourites, description: 'Every track you have liked, newest first.', trackIds: likes } : allPlaylists.find((p) => p.id === id)
  useDocumentTitle(playlist?.name ?? NOT_FOUND.playlistTitle)

  if (!playlist)
    return (
      <Container className="pt-36">
        <EmptyState icon={<ListMusic className="size-5" />} title={NOT_FOUND.playlistTitle} body={NOT_FOUND.playlistBody} action={<ButtonLink to="/crates">All crates</ButtonLink>} />
      </Container>
    )

  const own = !playlist.editorial && !liked
  const tracks = playlist.trackIds.map(getTrack).filter(Boolean) as Track[]
  const queue = tracks.map((t) => t.id)
  const total = tracks.reduce((n, t) => n + t.length, 0)

  return (
    <Container className="pt-28 sm:pt-32">
      <Link to="/crates" className="inline-flex min-h-10 items-center gap-2 rounded-[4px] text-[0.925rem] font-medium text-muted hover:text-ink">
        <ArrowLeft aria-hidden className="size-4" />
        All crates
      </Link>
      <section aria-labelledby="pl-title" className="mt-4 grid gap-8 md:grid-cols-[16rem_minmax(0,1fr)] md:items-end">
        <Mosaic trackIds={playlist.trackIds} liked={liked} className="w-full max-w-64" />
        <div>
          <p className="text-[0.9rem] font-medium text-muted">{playlist.editorial ? PLAYLISTS_PAGE.editorial : 'Your crate'}</p>
          <h1 id="pl-title" className="font-display mt-2 text-[2.6rem] leading-[1.03] font-semibold break-words sm:text-[4rem]">
            {playlist.name}
          </h1>
          {playlist.description && <p className="mt-3 max-w-xl text-[1rem] text-muted">{playlist.description}</p>}
          <p className="mt-3 text-[0.925rem] text-muted">
            {tracks.length} {tracks.length === 1 ? 'track' : 'tracks'}
            {tracks.length > 0 && `, ${formatTime(total)} in full`}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button icon={<Play className="size-4" fill="currentColor" />} disabled={!tracks.length} onClick={() => void player.play(queue[0], { queue, at: 0 })}>
              Play all
            </Button>
            <Button variant="secondary" icon={<Shuffle className="size-4" />} disabled={tracks.length < 2} onClick={() => { const q = [...queue].sort(() => Math.random() - 0.5); void player.play(q[0], { queue: q, at: 0 }) }}>
              Shuffle
            </Button>
            {own && (
              <>
                <Button variant="secondary" icon={<Pencil className="size-4" />} onClick={() => setRenaming(true)}>
                  Rename
                </Button>
                <Button variant="danger" icon={<Trash2 className="size-4" />} onClick={() => setConfirm(true)}>
                  Delete
                </Button>
              </>
            )}
            {playlist.editorial && (
              <Button
                variant="secondary"
                icon={<Copy className="size-4" />}
                onClick={() => {
                  const p = createPlaylist(`${playlist.name} copy`, playlist.trackIds)
                  toast(`Saved a copy as ${p.name}`)
                  navigate(`/crates/${p.id}`)
                }}
              >
                Save a copy
              </Button>
            )}
          </div>
        </div>
      </section>

      <section aria-label="Tracks" className="mt-12">
        {tracks.length ? (
          <ul className="flex flex-col gap-1">
            {tracks.map((t, i) => (
              <TrackRow
                key={t.id}
                track={t}
                queue={queue}
                index={i + 1}
                extra={
                  own ? (
                    <IconButton aria-label={`Remove ${t.title} from ${playlist.name}`} onClick={() => (removeFromPlaylist(playlist.id, t.id), toast(`Removed ${t.title}`))}>
                      <X aria-hidden className="size-[18px]" />
                    </IconButton>
                  ) : undefined
                }
              />
            ))}
          </ul>
        ) : (
          <EmptyState icon={<ListMusic className="size-5" />} title={liked ? PLAYLISTS_PAGE.favouritesEmpty : PLAYLISTS_PAGE.emptyPlaylist} body={PLAYLISTS_PAGE.emptyPlaylistHint} action={<ButtonLink to="/music">Browse the catalogue</ButtonLink>} />
        )}
      </section>

      {own && (
        <>
          <CreatePlaylistModal open={renaming} onClose={() => setRenaming(false)} title="Rename crate" submit="Save name" initial={playlist.name} onCreate={(n) => (renamePlaylist(playlist.id, n), toast('Crate renamed'))} />
          <Modal open={confirm} onClose={() => setConfirm(false)} title="Delete this crate?" description={`${playlist.name} and its track list will be removed from this device. The releases stay in the catalogue.`}>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setConfirm(false)} data-autofocus>
                Keep it
              </Button>
              <Button
                variant="danger"
                icon={<Trash2 className="size-4" />}
                onClick={() => {
                  deletePlaylist(playlist.id)
                  toast(`Deleted ${playlist.name}`)
                  navigate('/crates')
                }}
              >
                Delete crate
              </Button>
            </div>
          </Modal>
        </>
      )}
      {liked && tracks.length > 0 && (
        <p className="mt-6 text-[0.85rem] text-muted">
          Unlike a release with its heart.{' '}
          <button type="button" className="inline-flex min-h-10 items-center rounded-[4px] font-medium text-ink underline underline-offset-4" onClick={() => (likes.forEach((l) => toggleLike(l)), toast('Cleared liked releases'))}>
            Clear all
          </button>
        </p>
      )}
    </Container>
  )
}
