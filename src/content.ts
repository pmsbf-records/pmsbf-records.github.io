// Every string and record the site shows lives here. Swap the label, copy,
// roster and catalogue in this one file.

export const SITE = {
  name: 'PMSBF Records',
  short: 'PMSBF',
  tagline: 'Posting Music Should Be Free',
  email: 'hello@pmsbfrecords.example',
  demosEmail: 'demos@pmsbfrecords.example',
  city: 'Sheffield, UK',
  since: 2019,
  year: 2026,
}

/**
 * Photography goes through this map. The two files in public/images are
 * generated placeholders: replace them with your own photography (same
 * names, or point these paths elsewhere) and nothing else changes.
 */
export const IMAGES = {
  manifesto: '/images/manifesto.jpg',
  crowd: '/images/crowd.jpg',
} as const

export type NavLink = { label: string; to: string; description?: string }
export type NavItem = { label: string; to?: string; menu?: NavLink[] }

export const NAV: NavItem[] = [
  { label: 'Music', to: '/music' },
  { label: 'Roster', to: '/roster' },
  { label: 'Crates', to: '/crates' },
  {
    label: 'The label',
    menu: [
      { label: 'About PMSBF', to: '/about', description: 'Who we are and why everything is free' },
      { label: 'Using our music', to: '/faq', description: 'Downloads, credits, remixes and Content ID' },
      { label: 'Send us a demo', to: '/demos', description: 'Two tracks and a link is enough' },
    ],
  },
]

export const HERO = {
  line1: 'Posting music',
  line2a: 'should be ',
  line2b: 'free.',
  points: ['Every release, free to stream', 'Every download, no email wall', 'Six artists, no middle men'],
  primary: 'Listen to the catalogue',
  secondary: 'Meet the roster',
  note: 'No account, no ads, no pre-saves. Just music.',
}

export const GENRES = ['Lo-fi', 'Electronic', 'Cinematic', 'Acoustic', 'Hip hop', 'Ambient', 'Pop', 'Funk'] as const
export type Genre = (typeof GENRES)[number]
export const MOODS = ['Chill', 'Uplifting', 'Dreamy', 'Epic', 'Playful', 'Dark', 'Hopeful', 'Driving', 'Warm', 'Tense'] as const
export type Mood = (typeof MOODS)[number]

export type Track = {
  id: string
  title: string
  artist: string
  /** The EP or single this came from. Equal to the title on a single. */
  release: string
  genre: Genre
  moods: Mood[]
  bpm: number
  key: string
  minor: boolean
  /** Full-length duration in seconds, as listed. The in-browser preview is a shorter synthesised loop. */
  length: number
  energy: 1 | 2 | 3 | 4 | 5
  added: string
  plays: number
  seed: number
  blurb: string
}

const t = (id: string, title: string, artist: string, release: string, genre: Genre, moods: Mood[], bpm: number, key: string, minor: boolean, length: number, energy: Track['energy'], added: string, plays: number, seed: number, blurb: string): Track => ({ id, title, artist, release, genre, moods, bpm, key, minor, length, energy, added, plays, seed, blurb })

export const TRACKS: Track[] = [
  // Mara Voss
  t('night-bus', 'Night Bus', 'Mara Voss', 'Concrete Weather', 'Electronic', ['Driving', 'Dark'], 118, 'A', true, 187, 4, '2026-11-04', 61402, 11, 'A broken drum machine, one long bassline, and the sound of the last bus home.'),
  t('concrete-weather', 'Concrete Weather', 'Mara Voss', 'Concrete Weather', 'Electronic', ['Tense', 'Dark'], 126, 'F', true, 196, 5, '2026-11-04', 19852, 17, 'Rusty synths over a pulse that refuses to let up. Written during a week of rain.'),
  t('static-hymn', 'Static Hymn', 'Mara Voss', 'Concrete Weather', 'Ambient', ['Dreamy', 'Tense'], 74, 'B', true, 263, 1, '2026-11-04', 14502, 23, 'The comedown: tape hiss, a borrowed church organ and not much else.'),
  t('cheap-alarm', 'Cheap Alarm', 'Mara Voss', 'Cheap Alarm', 'Electronic', ['Uplifting', 'Driving'], 124, 'C', true, 201, 5, '2026-10-02', 18366, 29, 'A rising lead for anyone who has ever been late for a shift they hate.'),
  t('blackout-hour', 'Blackout Hour', 'Mara Voss', 'Blackout Hour', 'Electronic', ['Chill', 'Dreamy'], 108, 'G', true, 214, 3, '2026-08-12', 31170, 31, 'Soft house for the hour when the streetlights go out.'),

  // Halfway Market
  t('washing-line', 'Washing Line', 'Halfway Market', 'Corner Shop Hours', 'Lo-fi', ['Warm', 'Chill'], 82, 'F', false, 154, 2, '2026-11-18', 48210, 37, 'Dusty keys over a lazy swing beat, recorded in a room with a broken radiator.'),
  t('kettle-on', 'Kettle On', 'Halfway Market', 'Corner Shop Hours', 'Lo-fi', ['Warm', 'Hopeful'], 86, 'C', false, 151, 2, '2026-11-18', 35406, 41, 'Soft piano chords and a beat that sounds like a Sunday morning.'),
  t('bus-fare', 'Bus Fare', 'Halfway Market', 'Corner Shop Hours', 'Lo-fi', ['Chill', 'Dreamy'], 76, 'A', true, 148, 1, '2026-11-18', 41987, 43, 'Rainy-window chords and brushed drums. Two pounds twenty each way.'),
  t('two-sugars', 'Two Sugars', 'Halfway Market', 'Two Sugars', 'Lo-fi', ['Playful', 'Warm'], 88, 'D', true, 159, 3, '2026-09-23', 37290, 47, 'Head-nod drums and a mellow keys loop that leaves room for a voice.'),
  t('closing-time', 'Closing Time', 'Halfway Market', 'Closing Time', 'Acoustic', ['Warm', 'Hopeful'], 88, 'C', false, 176, 2, '2026-07-09', 30455, 53, 'Plucked patterns and one soft bass note, played after the pub shut.'),

  // Otis Blue
  t('late-rent', 'Late Rent', 'Otis Blue', 'Rented Room', 'Funk', ['Playful', 'Warm'], 104, 'E', true, 193, 3, '2026-10-16', 26781, 59, 'Clipped guitar stabs, a walking bass and a landlord who keeps ringing.'),
  t('gold-teeth', 'Gold Teeth', 'Otis Blue', 'Rented Room', 'Funk', ['Driving', 'Playful'], 110, 'A', true, 184, 4, '2026-10-16', 21733, 61, 'Tight drums, a slap bass and a lead line with a smirk on it.'),
  t('second-hand-suit', 'Second Hand Suit', 'Otis Blue', 'Rented Room', 'Funk', ['Warm', 'Uplifting'], 98, 'D', false, 170, 3, '2026-10-16', 15230, 67, 'Feel-good groove, cheeky melody, twelve pounds from the charity shop.'),
  t('pockets-empty', 'Pockets Empty', 'Otis Blue', 'Pockets Empty', 'Funk', ['Driving', 'Epic'], 96, 'C', true, 178, 5, '2026-06-27', 44620, 71, 'Heavy horns and a dark chord stab. Built for the walk home.'),
  t('good-suit', 'Good Suit', 'Otis Blue', 'Good Suit', 'Funk', ['Uplifting', 'Playful'], 112, 'C', false, 165, 4, '2026-05-30', 27703, 73, 'Bright chords and a sing-along lead. The one they always close with.'),

  // Nadia Faye
  t('long-division', 'Long Division', 'Nadia Faye', 'Quiet Architecture', 'Cinematic', ['Epic', 'Hopeful'], 76, 'D', true, 212, 4, '2026-09-30', 39876, 79, 'Slow pads that swell into a wide, brassy lift. Cut for a film that never came out.'),
  t('cloud-ceiling', 'Cloud Ceiling', 'Nadia Faye', 'Quiet Architecture', 'Ambient', ['Dreamy', 'Chill'], 70, 'E', false, 241, 1, '2026-09-30', 22094, 83, 'Glassy tones that drift in and out. Loops seamlessly under anything.'),
  t('field-notes', 'Field Notes', 'Nadia Faye', 'Quiet Architecture', 'Ambient', ['Warm', 'Dreamy'], 72, 'B', true, 236, 1, '2026-09-30', 12988, 89, 'Soft swells and a distant melody. Calm without being sleepy.'),
  t('snowline', 'Snowline', 'Nadia Faye', 'Snowline', 'Cinematic', ['Hopeful', 'Dreamy'], 68, 'G', false, 228, 2, '2026-07-22', 33019, 97, 'A gentle opening that grows into something very wide indeed.'),
  t('room-tone', 'Room Tone', 'Nadia Faye', 'Room Tone', 'Ambient', ['Dreamy', 'Tense'], 64, 'D', false, 258, 1, '2026-04-19', 14502, 101, 'The sound of an empty room with the heating on. Use it under everything.'),

  // The Pallbearers Club
  t('snake-bite', 'Snake Bite', 'The Pallbearers Club', 'Bad Weather Friends', 'Pop', ['Driving', 'Tense'], 148, 'E', true, 142, 5, '2026-12-04', 51022, 103, 'Three chords, one screaming amp and a chorus about a snake.'),
  t('rotten-fruit', 'Rotten Fruit', 'The Pallbearers Club', 'Bad Weather Friends', 'Pop', ['Playful', 'Dark'], 132, 'A', true, 158, 4, '2026-12-04', 28940, 107, 'Jangly verse, ugly chorus. Written in a car park in Leeds.'),
  t('nine-lives', 'Nine Lives', 'The Pallbearers Club', 'Bad Weather Friends', 'Pop', ['Uplifting', 'Driving'], 156, 'C', false, 151, 5, '2026-12-04', 33401, 109, 'The fastest thing we have ever put out. Drummers, look away.'),
  t('overdraft', 'Overdraft', 'The Pallbearers Club', 'Overdraft', 'Pop', ['Tense', 'Driving'], 144, 'F', true, 146, 5, '2026-08-30', 24561, 113, 'Boom-bap drums played by people who cannot afford a bank.'),
  t('slag-heap', 'Slag Heap', 'The Pallbearers Club', 'Slag Heap', 'Acoustic', ['Hopeful', 'Warm'], 120, 'G', false, 172, 3, '2026-03-14', 28840, 127, 'Open chords that feel like a long walk out of town.'),

  // DJ Solder
  t('tin-foil-rave', 'Tin Foil Rave', 'DJ Solder', 'Hard Wired', 'Hip hop', ['Playful', 'Driving'], 94, 'G', true, 168, 4, '2026-11-27', 55310, 131, 'Punchy drums, a bouncing bassline and a whistle hook off a broken toy.'),
  t('speaker-stack', 'Speaker Stack', 'DJ Solder', 'Hard Wired', 'Electronic', ['Driving', 'Epic'], 128, 'C', true, 201, 5, '2026-11-27', 22870, 137, 'Four-on-the-floor with a rising lead and no interest in subtlety.'),
  t('two-fingers', 'Two Fingers', 'DJ Solder', 'Hard Wired', 'Hip hop', ['Tense', 'Playful'], 88, 'D', true, 159, 3, '2026-11-27', 15230, 139, 'Gritty synths and a relentless pulse. For countdowns and chases.'),
  t('borrowed-amp', 'Borrowed Amp', 'DJ Solder', 'Borrowed Amp', 'Hip hop', ['Hopeful', 'Driving'], 92, 'F', false, 166, 3, '2026-06-11', 24561, 149, 'Optimistic boom-bap with bright keys and a steady stride.'),
  t('warehouse-kids', 'Warehouse Kids', 'DJ Solder', 'Warehouse Kids', 'Electronic', ['Uplifting', 'Driving'], 124, 'E', false, 189, 5, '2026-02-06', 18366, 151, 'Big chords, a soaring lead and a drop that lands exactly on cue.'),
]

export type Artist = {
  id: string
  name: string
  city: string
  since: number
  tags: string[]
  blurb: string
  /** Their newest release, shown on the roster page. */
  latest: string
}

export const ROSTER: Artist[] = [
  {
    id: 'mara-voss',
    name: 'Mara Voss',
    city: 'Glasgow',
    since: 2019,
    tags: ['Electronic', 'Post-punk'],
    blurb: 'Broken machines, night buses and one very loud bassline. Mara joined us after a support slot where the PA failed and she played the last three songs through a borrowed cassette deck.',
    latest: 'Concrete Weather',
  },
  {
    id: 'halfway-market',
    name: 'Halfway Market',
    city: 'Sheffield',
    since: 2020,
    tags: ['Lo-fi', 'Indie'],
    blurb: 'Four friends, one damp rehearsal room, songs about buses, kettles and the length of a working week.',
    latest: 'Corner Shop Hours',
  },
  {
    id: 'otis-blue',
    name: 'Otis Blue',
    city: 'Leeds',
    since: 2019,
    tags: ['Funk', 'Soul'],
    blurb: 'A soul band with a horn section borrowed from a wedding. The rent is always late and the suits are always second hand.',
    latest: 'Rented Room',
  },
  {
    id: 'nadia-faye',
    name: 'Nadia Faye',
    city: 'London',
    since: 2021,
    tags: ['Cinematic', 'Ambient'],
    blurb: 'Composes for films and empty rooms. Records pianos in churches she has talked her way into.',
    latest: 'Quiet Architecture',
  },
  {
    id: 'the-pallbearers-club',
    name: 'The Pallbearers Club',
    city: 'Barnsley',
    since: 2022,
    tags: ['Guitar pop', 'Punk'],
    blurb: 'Loud, fast, three chords and a grudge. They have never once asked us for money and they bring their own extension leads.',
    latest: 'Bad Weather Friends',
  },
  {
    id: 'dj-solder',
    name: 'DJ Solder',
    city: 'Bristol',
    since: 2020,
    tags: ['Hip hop', 'Breakbeat'],
    blurb: 'Bedroom breaks, soldered drum machines, no headliner. Sends a track every few weeks with the subject line "one more".',
    latest: 'Hard Wired',
  },
]

export const artistOf = (name: string) => ROSTER.find((a) => a.name === name)

export type Playlist = { id: string; name: string; description: string; trackIds: string[]; editorial?: boolean; createdAt?: string }

/** Crates our own people made: the label's equivalent of editorial playlists. */
export const EDITORIAL_PLAYLISTS: Playlist[] = [
  { id: 'night-bus-home', name: 'Night Bus Home', description: 'For the journey back after the last support act has packed up.', trackIds: ['night-bus', 'blackout-hour', 'static-hymn', 'two-fingers', 'cheap-alarm'], editorial: true },
  { id: 'kitchen-radio', name: 'Kitchen Radio', description: 'Damp, warm and slightly out of tune. Saturday, 10am.', trackIds: ['kettle-on', 'washing-line', 'two-sugars', 'second-hand-suit', 'good-suit'], editorial: true },
  { id: 'tape-deck-favourites', name: 'Tape Deck Favourites', description: 'The releases we play in the office most. Still only half a label.', trackIds: ['bus-fare', 'nine-lives', 'pockets-empty', 'tin-foil-rave', 'snowline', 'closing-time'], editorial: true },
  { id: 'hard-wired', name: 'Hard Wired', description: 'Everything with a drum machine and a grudge.', trackIds: ['speaker-stack', 'concrete-weather', 'warehouse-kids', 'snake-bite', 'rotten-fruit', 'overdraft'], editorial: true },
  { id: 'quiet-architecture', name: 'Quiet Architecture', description: 'Pieces that need a room with very little in it.', trackIds: ['long-division', 'field-notes', 'cloud-ceiling', 'room-tone', 'slag-heap'], editorial: true },
]

export const HOME = {
  railTitle: 'Latest from the label',
  railNote: 'One release per artist, newest first. Everything here is free to play and free to keep.',
  latestTitle: 'Out this month',
  latestLead: 'Press play on anything. Every preview is generated live in your browser, so nothing streams from a server.',
  browseAll: 'All 30 releases',
  whyTitle: 'How free actually works',
  why: [
    { icon: 'music', title: 'It goes up the day it is done', body: 'No pre-saves, no staggered rollouts, no waiting for a paywall to lift. A finished record is a posted record.' },
    { icon: 'sliders', title: 'The stems ship with it', body: 'Every release comes with drums, bass, chords and melody as separate parts. Mute them, loop them, rebuild the track.' },
    { icon: 'heart', title: 'Tapes and shirts pay for it', body: 'The label is funded by physicals, merch and the odd sold-out room. Never by locking the catalogue away from you.' },
  ],
  bandEyebrow: 'Since 2019',
  bandTitle: 'A label that behaves like a message board',
  bandBody: 'PMSBF started as a shared folder with a bad name and a simple rule: if we put a record out, anyone can hear it, keep it and cut it up. Six years later the rule has not changed. The only thing we ask is that you tell people where it came from.',
  bandPoints: ['12 releases a year, all free', 'Stems and artwork for every record', 'No playlist payola, no fake featurings', 'Nothing taken from the artists'],
  bandLink: 'Read the whole thing',
  stats: [
    { value: '30', label: 'Releases in the catalogue' },
    { value: '6', label: 'Artists on the roster' },
    { value: '0', label: 'Paywalls in six years' },
  ],
  ctaTitle: 'Send us what you have made',
  ctaBody: 'Two tracks and a link that plays without a login. We listen to everything and reply to everything, even when the answer is no.',
  ctaPrimary: 'Send a demo',
  ctaSecondary: 'Hear the catalogue',
}

export const BROWSE = {
  title: 'Catalogue',
  lead: 'Every record the label has posted. Filter by genre, mood, tempo or length, then play away. Previews are synthesised in your browser, so each one is a short loop of the track.',
  searchLabel: 'Search releases, artists or moods',
  empty: 'Nothing matches those filters.',
  emptyHint: 'Try removing a mood or widening the tempo range.',
  sorts: [
    { id: 'popular', label: 'Most played' },
    { id: 'newest', label: 'Newest first' },
    { id: 'bpm-asc', label: 'Tempo: slow to fast' },
    { id: 'bpm-desc', label: 'Tempo: fast to slow' },
    { id: 'length', label: 'Shortest first' },
  ],
  tempos: [
    { id: 'any', label: 'Any tempo', min: 0, max: 999 },
    { id: 'slow', label: 'Slow (under 85)', min: 0, max: 84 },
    { id: 'mid', label: 'Medium (85 to 110)', min: 85, max: 110 },
    { id: 'fast', label: 'Fast (over 110)', min: 111, max: 999 },
  ],
  lengths: [
    { id: 'any', label: 'Any length', min: 0, max: 9999 },
    { id: 'short', label: 'Under 2:45', min: 0, max: 164 },
    { id: 'medium', label: '2:45 to 3:30', min: 165, max: 210 },
    { id: 'long', label: 'Over 3:30', min: 211, max: 9999 },
  ],
}

export const ROSTER_PAGE = {
  title: 'The roster',
  lead: 'Six artists, all of them ours, none of them signed to anything else. Every release they make goes up here for free.',
  allLoops: 'Everything by this artist',
}

export const STEMS = [
  { id: 'drums', label: 'Drums' },
  { id: 'bass', label: 'Bass' },
  { id: 'chords', label: 'Chords' },
  { id: 'melody', label: 'Melody' },
] as const
export type StemId = (typeof STEMS)[number]['id']

export const ABOUT = {
  title: 'Posting music should be free',
  lead: 'We are an independent label in Sheffield. Everything we release is free to stream, free to download and free to cut up. That is the entire business plan.',
  story: [
    'PMSBF started in 2019 when four of us were putting out records on three different tiny labels and all of them wanted money up front for a release that half our friends could not afford to hear. One of us said the thing in a group chat as a joke — posting music should be free — and then nobody could think of a good argument against it.',
    'So we started a label with that as the rule instead of the slogan. Every record goes up the day it is finished, with its stems, its artwork and no email form between the listener and the song. Nothing is exclusive. Nothing is behind a pre-save. Nothing disappears after a week.',
    'The money comes from tapes, shirts, the odd sold-out room and a small number of people who pay us every month purely because they want to. All of it goes back into recording the next batch. We take nothing from the artists, and we do not own their songs.',
    'We are not trying to fix the music industry. We just run a label the way we wish labels were run, and we post the records for free.',
  ],
  howTitle: 'What we actually do',
  how: [
    { title: 'We pay for the recordings', body: 'Studio time, mixing, mastering, the odd borrowed amp. If a record costs us money, that is our problem, not the artist\'s.' },
    { title: 'We post everything, always', body: 'No timed exclusives and no takedowns. Once it is up, it stays up, on this site and anywhere you want to share it.' },
    { title: 'We hand over the parts', body: 'Stems, artwork and notes come with every release, so remixes, edits and DJ use need a nod rather than a lawyer.' },
    { title: 'We answer every demo', body: 'Two tracks and a link is enough. We listen to all of them and reply to all of them, usually within a fortnight.' },
  ],
  moneyTitle: 'How the label is funded',
  moneyBody: 'Tapes, shirts, gigs, and the people who chip in every month. Nothing from the catalogue, nothing from the artists. If we ever cannot afford to press something, we post it anyway.',
  numbers: [
    { value: '2019', label: 'The year we started' },
    { value: '30', label: 'Records posted' },
    { value: '6', label: 'Artists, all still here' },
    { value: '£0', label: 'Charged for a download' },
  ],
  contactTitle: 'Say hello',
  contactBody: 'Questions about a release, a licence, a remix or a show: write to us and a person will reply.',
  contactCta: 'Email the label',
  demosTitle: 'Got something we should hear?',
  demosBody: 'Send two tracks and a link that plays without an account. We do not need a press shot, a bio or a following.',
  demosCta: 'Send a demo',
}

export type DemoForm = {
  title: string
  lead: string
  note: string
  guidance: string[]
  sent: string
  sentBody: string
}

export const DEMOS = {
  title: 'Send us a demo',
  lead: 'Two finished tracks and a link that plays without a login is the whole application. No bio needed, no following needed, no fee, ever.',
  note: 'We listen to everything and reply within a fortnight. This demo form is a front-end demo: nothing is stored or emailed anywhere yet.',
  guidance: [
    'Send finished tracks, not iPhone recordings of a rehearsal.',
    'A private SoundCloud, Bandcamp or Drive link is fine, as long as it opens without an account.',
    'Two or three tracks is plenty. We will ask for more if we want it.',
    'We do not sign anything exclusive and we never charge for a release.',
  ],
  sent: 'Demo received',
  sentBody: 'Thanks. We listen in batches on Mondays, so give us a week or two before you chase us.',
} as const

export type FaqItem = { q: string; a: string; topic: string }

export const USAGE = {
  title: 'Using our music',
  lead: 'Everything we post is free to use, with almost no small print. Here is what we are fine with, and the few things we would rather you did not do.',
  searchLabel: 'Search the usage notes',
  empty: 'Nothing matches that search.',
  topics: ['All', 'Downloading', 'Crediting', 'Remixes and edits', 'YouTube and Content ID', 'The label'],
}

export const FAQ: FaqItem[] = [
  { topic: 'Downloading', q: 'Do I have to pay for anything?', a: 'No. Every release is free to stream and free to download from the player, with no account and no email form. There is no paid tier.' },
  { topic: 'Downloading', q: 'What do I get when I download?', a: 'A WAV of the preview loop, mixed from whichever stems you left switched on. For full-length files, write to us and we will send them.' },
  { topic: 'Downloading', q: 'Can I put the files on my own device or a hard drive?', a: 'Yes. Keep them, back them up, put them on a stick for the van. They are yours to listen to for as long as you like.' },
  { topic: 'Crediting', q: 'Do I have to credit you?', a: 'You do not have to, but we would love it if you did. The credit we like is "Artist — Release, PMSBF Records".' },
  { topic: 'Crediting', q: 'Can I use the music in a video, podcast or stream?', a: 'Yes, including monetised videos and paid client work. No licence, no fee, no reporting. Use as much as you want.' },
  { topic: 'Crediting', q: 'Can I play it in a shop, café or at a club?', a: 'Yes. If it is a public space with a PRS licence, our catalogue is already covered by our side of the paperwork.' },
  { topic: 'Remixes and edits', q: 'Can I remix, sample or slow a track down?', a: 'Go ahead. Everything ships with its stems. Change the tempo, keep one part, rebuild it as something else entirely.' },
  { topic: 'Remixes and edits', q: 'Can I release my remix?', a: 'Yes, as long as it is free too, and the original artist is credited. If you want to sell it, email us and we will put you in touch with them.' },
  { topic: 'Remixes and edits', q: 'Can I put the track on a compilation or a mixtape?', a: 'Yes, free or not-for-profit ones. For commercial compilations, ask us first — the answer is usually yes.' },
  { topic: 'YouTube and Content ID', q: 'Will I get a Content ID claim?', a: 'No. We do not register our catalogue with Content ID and we never claim videos. If a distributor claims one of our records, forward it to us and we will sort it.' },
  { topic: 'YouTube and Content ID', q: 'Can I use the music in ads?', a: 'Yes, including paid ads, on any platform, with no spend limit. We only ask that you do not imply the artist endorses the product.' },
  { topic: 'The label', q: 'Can I still buy something?', a: 'Tapes, shirts and the occasional poster are announced on the releases page. The music itself is never for sale.' },
  { topic: 'The label', q: 'Do you own the artists\' songs?', a: 'No. The artists keep their copyright. We get a licence to post the record for free, and that is the whole deal.' },
]

export const PLAYLISTS_PAGE = {
  title: 'Crates',
  lead: 'Sets our own people put together, plus the crates you build. Yours are saved on this device.',
  yours: 'Your crates',
  editorial: 'Crates from the label',
  emptyYours: 'You have no crates yet.',
  emptyYoursHint: 'Make one here, or use the plus button on any release.',
  emptyPlaylist: 'This crate is empty.',
  emptyPlaylistHint: 'Browse the catalogue and add releases with the plus button.',
  favourites: 'Liked releases',
  favouritesEmpty: 'Releases you like show up here.',
}

export const FOOTER = {
  blurb: 'PMSBF Records: an independent label in Sheffield that posts every record for free, with the stems.',
  columns: [
    { title: 'Music', links: [{ label: 'Catalogue', to: '/music' }, { label: 'Crates', to: '/crates' }, { label: 'Newest first', to: '/music?sort=newest' }] },
    { title: 'The label', links: [{ label: 'Roster', to: '/roster' }, { label: 'About PMSBF', to: '/about' }, { label: 'Using our music', to: '/faq' }] },
    { title: 'Get involved', links: [{ label: 'Send a demo', to: '/demos' }, { label: 'Liked releases', to: '/crates/liked' }, { label: 'Find an artist', to: '/roster' }] },
  ],
  legal: 'Artists, releases and photography here are fictional placeholders.',
}

export const NOT_FOUND = {
  title: 'This one is out of print',
  body: 'We could not find that page. It may have moved, or the link may be wrong.',
  home: 'Back to the label',
  browse: 'Browse the catalogue',
  trackTitle: 'Release not found',
  trackBody: 'That release is not in the catalogue. It may have been renamed.',
  playlistTitle: 'Crate not found',
  playlistBody: 'That crate does not exist on this device. It may have been deleted.',
}
