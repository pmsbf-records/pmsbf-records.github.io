# PMSBF Records

The website for PMSBF — *Posting Music Should Be Free* — an independent label in
Sheffield. Everything the label posts is free to stream, free to download and
free to remix, so the site has no accounts, no paywalls and no licensing tier:
just a catalogue that plays.

- **Home** (`/`): hero, a rail of the latest release from each artist, the
  month's releases, "how free actually works", the label's numbers and a demo
  call to action.
- **Catalogue** (`/music`): search, genre, mood, tempo and length filters, sort,
  a liked-only toggle, play all and shuffle. Filters live in the URL
  (`/music?genre=Lo-fi&mood=Chill&sort=newest`); on small screens they open in a
  drawer.
- **Release** (`/music/:id`): sleeve art, a seekable waveform, the four stems
  (drums, bass, chords, melody) you can mute while it plays, a free WAV download
  of the parts you leave on, details, the artist's note and more from the label.
- **Roster** (`/roster`, `/roster/:id`): each artist with a bio, their newest
  sleeve and their three latest releases.
- **Crates** (`/crates`, `/crates/:id`, `/crates/liked`): five crates from the
  label plus your own (create, rename, delete, add and remove releases, copy a
  label crate) and liked releases, all saved on this device.
- **About** (`/about`) and **Using our music** (`/faq`): the story, how the label
  is funded, and searchable notes on downloads, credits, remixes and Content ID.
- **Demos** (`/demos`): a submission form posting to the Worker, with its own
  validation and reference number.
- A player bar on every page: previous, play, next, seek, loop, stems, volume,
  like, add to a crate. Space toggles playback when focus is on the page.

Audio is synthesised in the browser from each release's seed, key and tempo, so
nothing streams from a server and every preview is a short loop.

## Where things live

| What | Where |
| --- | --- |
| All copy, releases, roster, crates, FAQ, image paths | `src/content.ts` |
| Colour, type, radius, shadow and motion tokens | `src/styles.css` (`@theme`) |
| Synthesiser (stems from seed, key, tempo, genre) and WAV export | `src/audio/synth.ts` |
| Shared player (queue, seek, stems, volume, loop, Media Session) | `src/audio/player.ts`, hooks in `src/lib/player.tsx` |
| Likes and crates (localStorage) | `src/lib/store.tsx` |
| Components | `src/components/` |
| Pages | `src/pages/` |
| Worker: `GET /api/health`, `POST /api/demos`, JSON 404 for other `/api/*` | `src/worker/index.ts` |

## Swapping in real music and photos

- **Audio**: `renderStems(track)` in `src/audio/synth.ts` returns four
  `AudioBuffer`s. Replace it with a function that fetches and decodes your stem
  files (`ctx.decodeAudioData`) and the player, stems and downloads keep working.
- **Photos**: `IMAGES` in `src/content.ts` points at `public/images/manifesto.jpg`
  and `crowd.jpg`, both generated placeholders. Drop your own photography in
  under the same names or point the paths elsewhere.
- **Sleeve art**: generated from each release's `seed` in
  `src/components/Cover.tsx`. Swap the SVG for `<img>` if you have real artwork.
- **Placeholders**: the artists, releases, copy and `@pmsbfrecords.example`
  email addresses are fictional. Replace them before the site goes live.

```sh
bun install
bun run dev        # http://localhost:5353
bun run typecheck
bun run build
```

Deploys as a Worker plus static assets (`deploy.json`), so `/api/demos` keeps
working in production.
