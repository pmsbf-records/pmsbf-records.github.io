import { ListMusic, Plus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'

import { Button } from '../components/Button'
import { Container, EmptyState, PageHeader } from '../components/Layout'
import { PlaylistCard } from '../components/PlaylistCard'
import { useToast } from '../components/Toast'
import { CreatePlaylistModal } from '../components/TrackActions'
import { EDITORIAL_PLAYLISTS, PLAYLISTS_PAGE } from '../content'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Playlists() {
  useDocumentTitle('Crates')
  const { playlists, likes, createPlaylist } = useStore()
  const [creating, setCreating] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()
  const grid = 'mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5'
  return (
    <Container>
      <PageHeader title={PLAYLISTS_PAGE.title} lead={PLAYLISTS_PAGE.lead}>
        <Button className="mt-7" icon={<Plus className="size-4" />} onClick={() => setCreating(true)}>
          New crate
        </Button>
      </PageHeader>

      <section aria-labelledby="yours">
        <h2 id="yours" className="font-display text-[1.9rem] font-semibold">
          {PLAYLISTS_PAGE.yours}
        </h2>
        <ul className={grid}>
          <PlaylistCard liked to="/crates/liked" playlist={{ id: 'liked', name: PLAYLISTS_PAGE.favourites, description: '', trackIds: likes }} />
          {playlists.map((p) => (
            <PlaylistCard key={p.id} playlist={p} to={`/crates/${p.id}`} />
          ))}
        </ul>
        {!playlists.length && <EmptyState className="mt-8" icon={<ListMusic className="size-5" />} title={PLAYLISTS_PAGE.emptyYours} body={PLAYLISTS_PAGE.emptyYoursHint} action={<Button variant="secondary" icon={<Plus className="size-4" />} onClick={() => setCreating(true)}>Create a crate</Button>} />}
      </section>

      <section aria-labelledby="editorial" className="mt-20">
        <h2 id="editorial" className="font-display text-[1.9rem] font-semibold">
          {PLAYLISTS_PAGE.editorial}
        </h2>
        <ul className={grid}>
          {EDITORIAL_PLAYLISTS.map((p) => (
            <PlaylistCard key={p.id} playlist={p} to={`/crates/${p.id}`} />
          ))}
        </ul>
      </section>

      <CreatePlaylistModal
        open={creating}
        onClose={() => setCreating(false)}
        onCreate={(name) => {
          const p = createPlaylist(name)
          toast(`Created ${p.name}`)
          navigate(`/crates/${p.id}`)
        }}
      />
    </Container>
  )
}
