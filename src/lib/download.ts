import { player } from '../audio/player'
import { encodeWav } from '../audio/synth'
import { STEMS, type StemId, type Track } from '../content'

const ALL = Object.fromEntries(STEMS.map((s) => [s.id, true])) as Record<StemId, boolean>

/** Renders the track's preview with the chosen stems and saves it as a WAV. */
export async function downloadPreview(track: Track, stems: Record<StemId, boolean> = ALL) {
  const buffers = await player.stemsFor(track)
  const blob = encodeWav(buffers, stems)
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  const muted = STEMS.filter((s) => !stems[s.id]).map((s) => s.id)
  a.href = url
  a.download = `pmsbf-${track.id}${muted.length ? '-no-' + muted.join('-') : ''}.wav`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}
