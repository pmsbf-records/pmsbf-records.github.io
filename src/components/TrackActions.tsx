import { Check, Download, Heart, ListPlus, LoaderCircle, Plus } from 'lucide-react'
import { useState } from 'react'

import { STEMS, type StemId, type Track } from '../content'
import { cx } from '../lib/cx'
import { downloadPreview } from '../lib/download'
import { useStore } from '../lib/store'
import { Button, IconButton } from './Button'
import { Input } from './Field'
import { Menu } from './Menu'
import { Modal } from './Overlay'
import { useToast } from './Toast'

export function LikeButton({ track, className, force }: { track: Track; className?: string; force?: 'hover' | 'focus' | 'pressed' }) {
  const { likes, toggleLike } = useStore()
  const toast = useToast()
  const liked = likes.includes(track.id)
  return (
    <IconButton
      aria-label={liked ? `Remove ${track.title} from liked releases` : `Like ${track.title}`}
      aria-pressed={liked}
      force={force}
      className={className}
      onClick={() => toast(toggleLike(track.id) ? `Added ${track.title} to liked releases` : `Removed ${track.title} from liked releases`)}
    >
      <Heart aria-hidden className={cx('size-[18px]', liked && 'animate-pop text-accent')} fill={liked ? 'currentColor' : 'none'} />
    </IconButton>
  )
}

/** Plus menu listing the visitor's crates, with "New crate" at the bottom. */
export function AddToPlaylist({ track, className, align = 'end', variant = 'icon', placement }: { track: Track; className?: string; align?: 'start' | 'end'; variant?: 'icon' | 'button'; placement?: 'top' | 'bottom' }) {
  const { playlists, addToPlaylist, removeFromPlaylist, createPlaylist } = useStore()
  const toast = useToast()
  const [creating, setCreating] = useState(false)
  return (
    <>
      <Menu
        label={`Add ${track.title} to a crate`}
        align={align}
        placement={placement}
        header={<p className="px-3 pt-2 pb-1.5 text-[0.8rem] font-medium text-muted">Add to a crate</p>}
        items={[
          ...playlists.map((p) => {
            const has = p.trackIds.includes(track.id)
            return {
              id: p.id,
              label: p.name,
              checked: has,
              icon: has ? <Check className="size-4 text-ink" /> : <ListPlus className="size-4" />,
              onSelect: () => {
                if (has) {
                  removeFromPlaylist(p.id, track.id)
                  toast(`Removed from ${p.name}`)
                } else {
                  addToPlaylist(p.id, track.id)
                  toast(`Added to ${p.name}`)
                }
              },
            }
          }),
          { id: '__new', label: 'New crate', icon: <Plus className="size-4" />, onSelect: () => setCreating(true) },
        ]}
        trigger={({ props }) =>
          variant === 'icon' ? (
            <IconButton aria-label={`Add ${track.title} to a crate`} className={className} {...props}>
              <Plus aria-hidden className="size-[18px]" />
            </IconButton>
          ) : (
            <Button variant="secondary" icon={<Plus className="size-4" />} className={className} {...props}>
              Add to a crate
            </Button>
          )
        }
      />
      <CreatePlaylistModal
        open={creating}
        onClose={() => setCreating(false)}
        onCreate={(name) => {
          const p = createPlaylist(name, [track.id])
          toast(`Created ${p.name} with ${track.title}`)
        }}
      />
    </>
  )
}

export function CreatePlaylistModal({ open, onClose, onCreate, initial = '', title = 'New crate', submit = 'Create crate' }: { open: boolean; onClose: () => void; onCreate: (name: string) => void; initial?: string; title?: string; submit?: string }) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <PlaylistNameForm initial={initial} submit={submit} onCancel={onClose} onSubmit={(n) => (onCreate(n), onClose())} />
    </Modal>
  )
}

function PlaylistNameForm({ initial, submit, onSubmit, onCancel }: { initial: string; submit: string; onSubmit: (name: string) => void; onCancel: () => void }) {
  const [name, setName] = useState(initial)
  const [error, setError] = useState('')
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const n = name.trim()
        if (!n) return setError('Give your crate a name.')
        if (n.length > 40) return setError('Keep the name under 40 characters.')
        onSubmit(n)
      }}
      className="flex flex-col gap-5"
    >
      <Input data-autofocus label="Name" value={name} maxLength={60} placeholder="Night bus tunes" error={error} onChange={(e) => (setName(e.target.value), setError(''))} />
      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{submit}</Button>
      </div>
    </form>
  )
}

/** Downloads the preview as a WAV, mixed from whichever stems are switched on. Free, no account. */
export function DownloadButton({ track, stems, variant = 'icon', className }: { track: Track; stems?: Record<StemId, boolean>; variant?: 'icon' | 'button'; className?: string }) {
  const toast = useToast()
  const [busy, setBusy] = useState(false)
  const run = async () => {
    setBusy(true)
    try {
      await downloadPreview(track, stems)
      const muted = stems ? STEMS.filter((s) => !stems[s.id]).length : 0
      toast(muted ? `Downloaded ${track.title} without ${muted} stem${muted > 1 ? 's' : ''}` : `Downloaded ${track.title}`)
    } catch {
      toast('That download failed. Please try again.')
    } finally {
      setBusy(false)
    }
  }
  if (variant === 'button')
    return (
      <Button variant="secondary" loading={busy} icon={<Download className="size-4" />} onClick={run} className={className}>
        Download
      </Button>
    )
  return (
    <IconButton aria-label={`Download ${track.title}`} onClick={run} disabled={busy} className={className}>
      {busy ? <LoaderCircle aria-hidden className="size-[18px] animate-spin" /> : <Download aria-hidden className="size-[18px]" />}
    </IconButton>
  )
}
