import type { PlatformKey } from '../components/PlatformIcon';

export type PageRoute = 'home' | 'music' | 'about' | 'connect';

export interface Track {
  id: string;
  title: string;
  plays?: string;
  releaseDate?: string;
  genre?: string;
  isLatest?: boolean;
  soundcloudUrl?: string;
  durationLabel: string;
  durationSeconds: number;
  bpm: number;
  chords: number[][];
}

export interface AlbumRelease {
  id: string;
  title: string;
  year: string;
  formatHome: string;
  formatMusic: string;
  artistPageLabel: string;
  homeDescription: string;
  musicDescription: string;
  tracks?: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface ShopItem {
  id: string;
  title: string;
  price: number;
  priceLabel: string;
  type: 'ep' | 'single';
  subtitle?: string;
  description?: string;
}

export interface StreamingChannel {
  id: string;
  platform: string;
  iconKey: PlatformKey;
  homeSubtext: string;
  musicBadge: string;
  musicTitle: string;
  connectBadge: string;
  connectTitle: string;
  url: string;
}

export interface BioChapter {
  id: string;
  kicker: string;
  title: string;
  body: string;
}

export const SOUNDCLOUD_PROFILE_URL = 'https://soundcloud.com/user-452250490';

export const ARTIST_INFO = {
  name: 'Ronnie W. Scott',
  displayName: 'RONNIE W. SCOTT',
  tagline: 'Singer Songwriter | Indie Artist',
  quote: "Lifelong amateur songwriter. Turning pro now. It's never too late!",
  locationShort: 'Greensboro, GA',
  locationFull: 'Greensboro, Georgia',
  publishing: "Jug's Creations (Est. 2016)",
  emails: [
    'ronniewscott@ronniewscottmusic.com',
    'ronniescott@minutemanmusic.net',
  ],
  heroImage: {
    url: '/hero-porch.jpg',
    alt: 'Front porch in Greensboro, Georgia',
  },
  aboutImage: {
    url: '/about-porch.jpg',
    alt: 'Acoustic guitar on a Southern front porch in Greensboro, Georgia',
  },
};

export const SOUNDCLOUD_STATS = {
  followers: '174',
  tracks: '30',
  totalPlays: '~8,627',
};

export const LATEST_TRACK: Track = {
  id: 'dont-suck',
  title: "DON'T SUCK!",
  releaseDate: '10 Dec 2026',
  isLatest: true,
  soundcloudUrl: 'https://soundcloud.com/user-452250490/dont-suck',
  durationLabel: '0:24',
  durationSeconds: 24,
  bpm: 108,
  chords: [
    [196.0, 246.94, 293.66, 392.0],
    [130.81, 164.81, 196.0, 329.63],
    [146.83, 220.0, 293.66, 369.99],
    [196.0, 246.94, 293.66, 392.0],
  ],
};

export const TOP_TRACKS: Track[] = [
  {
    id: 'comes-and-goes',
    title: 'COMES AND GOES',
    plays: '2,195 plays',
    releaseDate: '18 Nov 2026',
    genre: 'Folk & Singer-Songwriter',
    soundcloudUrl: 'https://soundcloud.com/user-452250490/comes-and-goes',
    durationLabel: '0:24',
    durationSeconds: 24,
    bpm: 92,
    chords: [
      [130.81, 164.81, 196.0, 261.63],
      [110.0, 164.81, 220.0, 261.63],
      [174.61, 220.0, 261.63, 349.23],
      [196.0, 246.94, 293.66, 392.0],
    ],
  },
  {
    id: 'very-special-memory',
    title: 'VERY SPECIAL MEMORY - mv',
    plays: '1,885 plays',
    releaseDate: '27 Oct 2026',
    soundcloudUrl: 'https://soundcloud.com/user-452250490/very-special-memory-mv-4',
    durationLabel: '0:24',
    durationSeconds: 24,
    bpm: 78,
    chords: [
      [146.83, 220.0, 293.66, 369.99],
      [110.0, 164.81, 220.0, 277.18],
      [123.47, 185.0, 246.94, 293.66],
      [196.0, 246.94, 293.66, 392.0],
    ],
  },
  {
    id: 'dream-your-dream',
    title: 'DREAM YOUR DREAM',
    plays: '1,251 plays',
    releaseDate: '18 Nov 2026',
    soundcloudUrl: 'https://soundcloud.com/user-452250490/dream-your-dream',
    durationLabel: '0:24',
    durationSeconds: 24,
    bpm: 86,
    chords: [
      [196.0, 246.94, 293.66, 392.0],
      [164.81, 196.0, 246.94, 329.63],
      [130.81, 164.81, 196.0, 329.63],
      [146.83, 220.0, 293.66, 369.99],
    ],
  },
  {
    id: 'one-of-us-is-crazy',
    title: 'One of us is Crazy',
    plays: '265 plays',
    releaseDate: '22 Nov 2026',
    genre: 'Country',
    soundcloudUrl: 'https://soundcloud.com/user-452250490/one-of-us-is-crazy',
    durationLabel: '0:24',
    durationSeconds: 24,
    bpm: 104,
    chords: [
      [110.0, 164.81, 220.0, 277.18],
      [146.83, 220.0, 293.66, 369.99],
      [164.81, 207.65, 246.94, 329.63],
      [110.0, 164.81, 220.0, 277.18],
    ],
  },
  {
    id: 'tailgate-talkin',
    title: "TAILGATE TALKIN'",
    plays: '245 plays',
    releaseDate: '27 Oct 2026',
    soundcloudUrl: 'https://soundcloud.com/user-452250490/tailgate-talkin-1',
    durationLabel: '0:24',
    durationSeconds: 24,
    bpm: 112,
    chords: [
      [164.81, 207.65, 246.94, 329.63],
      [110.0, 164.81, 220.0, 277.18],
      [123.47, 155.56, 220.0, 246.94],
      [164.81, 207.65, 246.94, 329.63],
    ],
  },
  {
    id: 'lonely-train',
    title: 'LONELY TRAIN',
    plays: '222 plays',
    releaseDate: '21 Nov 2026',
    genre: 'Bluegrass',
    soundcloudUrl: 'https://soundcloud.com/user-452250490/the-lonely-train-f',
    durationLabel: '0:24',
    durationSeconds: 24,
    bpm: 82,
    chords: [
      [164.81, 196.0, 246.94, 329.63],
      [130.81, 164.81, 196.0, 329.63],
      [196.0, 246.94, 293.66, 392.0],
      [146.83, 220.0, 293.66, 369.99],
    ],
  },
];

export const ALL_TRACKS: Track[] = [
  LATEST_TRACK,
  ...TOP_TRACKS.filter((track) => !track.soundcloudUrl),
];

export const ALBUMS: AlbumRelease[] = [
  {
    id: 'so-far-so-good',
    title: 'So Far, So Good',
    year: '2023',
    formatHome: '2023 · Album',
    formatMusic: '2023 · Full Album',
    artistPageLabel: 'Spotify & Apple Music Artist Page 1',
    homeDescription: 'Full-length 2023 album rooted in Southern front-porch storytelling.',
    musicDescription:
      "Released in 2023, this album captures Ronnie's warm country and folk storytelling—honest songs written from Greensboro, Georgia, shaped by family, friends, and a lifetime of melodies.",
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAOwGrSn5UwI7DCsCXam4BeS_L4af0CtcrBPHGu0w4sfr8Pv65cg_BKvIQNvLuH32tIC0XqtC_HrYELV1tvNZlnqnvl4Wuxky9SZ5dcNmbpnHfwTHMkp0C5zCzuJayjd_Oa2aNcm44-1HxvdfsLAjZq1QOGcAP4SBDufaRZBNgw4O3Mo3T3RXv6KXez0bYsN008_Z_DKz5XlR2XrjLgzOOGB9b_dF5gw763nCN-uMB03QZory_0ERYHegg1vgbIEg',
    imageAlt: 'Man sitting on a porch — So Far, So Good album cover',
  },
  {
    id: 'paradoxical-man',
    title: 'Paradoxical Man',
    year: '2020',
    formatHome: '2020 · Album',
    formatMusic: '2020 · Full Album',
    artistPageLabel: 'Spotify & Apple Music Artist Page 1',
    homeDescription: "2020 album exploring life's turns, faith, and country-folk reflection.",
    musicDescription:
      "His 2020 full-length release pairing reflective country ballads with acoustic Americana arrangements, following the establishment of Jug's Creations publishing in 2016.",
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCpuUJaD8XRV58TggNrk69wGyiOLTe-clSrvFNK3vq-5lyYoRjjmgyyEKrmKSy-vP_NBqIHSYELQuBHk5PGY_HoA02dfJ846tS5Yx19_hScDREtr228yRIW6rKaCAnEQKlBiwdDxXfFXykuC5UuuwOSPd7bxWEivkkU6asaZ1w2EFjmDBsuJuT3BiSfVC3yq5hNEIj9Nvwcz0cy-AmMcUbnKAfGM0T2eK-xDpCSxoP3zDQMXuC9L6rD4Ki6ENSHjQ',
    imageAlt: 'Paradoxical Man 2020 album cover',
  },
  {
    id: 'songs-of-a-father-husband-son',
    title: 'Songs of a Father – Husband – Son',
    year: '2018',
    formatHome: '2018 · EP',
    formatMusic: '2018 · EP',
    artistPageLabel: 'Spotify & Apple Music Artist Page 2',
    homeDescription: '2018 EP inspired by family, fatherhood, and lifelong songwriting.',
    musicDescription:
      "Released in 2018, this heartfelt EP centers on the roles and relationships that inspire Ronnie's songwriting. Available in the shop for $15.00.",
    tracks: [
      'Walk Away',
      "Don't Suck!",
      'If God Is a Girl',
      'Lonely Eyes',
      'True Love',
      'Never Crossed My Heart',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAuvpkrPRRfQcYDp58RHTNQEcb8aVVwrfGDh018HaHvZ4h88mrTaszi0iRQF5FE1bO1HuFznJA5BPJ737p1UWSUkXKwJP8H9wqcDdtvb-g2kj1uuFiLsQKG0QwpfxF0fm5y3YjGT8XjosJZnf758Xz2YHmQp3doy5OfQjzbUySfc4U1a68LAemtGPpGzC4Bi6I8h2bTrb5WSuKYxP8__aBB7PiEnAd4X7to-Z9bym2Z_bkH2PS7-LQlZDc5CWE8qvZobO4',
    imageAlt: 'Songs of a Father – Husband – Son 2018 EP cover',
  },
];

export const STREAMING_CHANNELS: StreamingChannel[] = [
  {
    id: 'spotify-1',
    platform: 'Spotify',
    iconKey: 'spotify',
    homeSubtext: 'So Far, So Good / Paradoxical Man',
    musicBadge: 'Spotify · Artist Page 1',
    musicTitle: "'So Far, So Good' / 'Paradoxical Man'",
    connectBadge: 'Spotify',
    connectTitle: "'So Far, So Good' / 'Paradoxical Man'",
    url: 'https://open.spotify.com/artist/4j15WliqZcsDSjYqgJveiS',
  },
  {
    id: 'spotify-2',
    platform: 'Spotify',
    iconKey: 'spotify',
    homeSubtext: '2018 EP Page',
    musicBadge: 'Spotify · Artist Page 2',
    musicTitle: "2018 EP — 'Songs of a Father – Husband – Son'",
    connectBadge: 'Spotify',
    connectTitle: '2018 EP Page',
    url: 'https://open.spotify.com/artist/21dAxlUDiO1m1dzteX8aYT',
  },
  {
    id: 'apple-1',
    platform: 'Apple Music',
    iconKey: 'applemusic',
    homeSubtext: 'So Far, So Good / Paradoxical Man',
    musicBadge: 'Apple Music · Artist Page 1',
    musicTitle: "'So Far, So Good' / 'Paradoxical Man'",
    connectBadge: 'Apple Music',
    connectTitle: "'So Far, So Good' / 'Paradoxical Man'",
    url: 'https://music.apple.com/us/artist/ronnie-w-scott/1502870902',
  },
  {
    id: 'apple-2',
    platform: 'Apple Music',
    iconKey: 'applemusic',
    homeSubtext: '2018 EP Page',
    musicBadge: 'Apple Music · Artist Page 2',
    musicTitle: "2018 EP — 'Songs of a Father – Husband – Son'",
    connectBadge: 'Apple Music',
    connectTitle: '2018 EP Page',
    url: 'https://music.apple.com/us/artist/ronnie-w-scott/1438196069',
  },
  {
    id: 'soundcloud',
    platform: 'SoundCloud',
    iconKey: 'soundcloud',
    homeSubtext: '174 followers · 30 tracks',
    musicBadge: 'SoundCloud Profile',
    musicTitle: 'Ronnie W. Scott (174 followers · 30 tracks)',
    connectBadge: 'SoundCloud',
    connectTitle: '174 followers · 30 tracks',
    url: SOUNDCLOUD_PROFILE_URL,
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    iconKey: 'youtube',
    homeSubtext: 'Topic Channel',
    musicBadge: 'YouTube',
    musicTitle: 'Ronnie W. Scott — Topic Channel',
    connectBadge: 'YouTube',
    connectTitle: 'Topic Channel Only',
    url: 'https://www.youtube.com/channel/UCZDGxeSEs0_BZ0mtIwIvA_Q',
  },
  {
    id: 'facebook',
    platform: 'Facebook Page',
    iconKey: 'facebook',
    homeSubtext: '399 followers',
    musicBadge: 'Facebook Page',
    musicTitle: 'Ronnie W. Scott (399 followers)',
    connectBadge: 'Facebook Page',
    connectTitle: '399 followers',
    url: 'https://www.facebook.com/jugscreations/',
  },
];

export const FOOTER_PLATFORM_LINKS: {
  id: string;
  label: string;
  iconKey: PlatformKey;
  url: string;
}[] = [
  {
    id: 'footer-spotify',
    label: 'Spotify',
    iconKey: 'spotify',
    url: 'https://open.spotify.com/artist/4j15WliqZcsDSjYqgJveiS',
  },
  {
    id: 'footer-apple',
    label: 'Apple Music',
    iconKey: 'applemusic',
    url: 'https://music.apple.com/us/artist/ronnie-w-scott/1502870902',
  },
  { id: 'footer-soundcloud', label: 'SoundCloud', iconKey: 'soundcloud', url: SOUNDCLOUD_PROFILE_URL },
  {
    id: 'footer-youtube',
    label: 'YouTube',
    iconKey: 'youtube',
    url: 'https://www.youtube.com/channel/UCZDGxeSEs0_BZ0mtIwIvA_Q',
  },
  {
    id: 'footer-facebook',
    label: 'Facebook',
    iconKey: 'facebook',
    url: 'https://www.facebook.com/jugscreations/',
  },
];

export const BIO_CHAPTERS: BioChapter[] = [
  {
    id: 'chapter-1',
    kicker: 'Chapter I · Mississippi',
    title: 'Growing Up & Writing at 14',
    body: 'Born and raised in Mississippi, Ronnie W. Scott picked up the craft early—starting to write his own songs at just 14 years old. Those Southern roots laid the foundation for a lifetime of country and folk storytelling.',
  },
  {
    id: 'chapter-2',
    kicker: 'Chapter II · Service & Georgia',
    title: 'US Air Force Veteran & Greensboro Home',
    body: 'A proud US Air Force veteran, Ronnie later lived in Athens, Georgia before settling in Greensboro, Georgia—where he continues to write, record, and share new music.',
  },
  {
    id: 'chapter-3',
    kicker: 'Chapter III · 2016 & Nashville',
    title: "Jug's Creations Publishing",
    body: 'In 2016, Ronnie started his own publishing company, Jug’s Creations. With his catalog organized and his voice sharpened, his songs have been pitched in Nashville alongside his own independent releases.',
  },
  {
    id: 'chapter-4',
    kicker: 'Chapter IV · Inspiration',
    title: 'Inspired by Family and Friends',
    body: "Every release—from his 2018 EP 'Songs of a Father – Husband – Son' to 'Paradoxical Man' (2020) and 'So Far, So Good' (2023)—draws directly from family, friends, and the conviction that it is never too late to turn pro.",
  },
];

export const FEATURED_EP: ShopItem = {
  id: 'ep-father-husband-son',
  title: 'FATHER – HUSBAND – SON EP',
  price: 15.0,
  priceLabel: '$15.00',
  type: 'ep',
  subtitle: '2018 EP',
  description: 'Complete 2018 EP release.',
};

export const SINGLES_CATALOG: ShopItem[] = [
  { id: 'single-carry-on', title: 'Carry On', price: 0.99, priceLabel: '$0.99', type: 'single' },
  { id: 'single-get-right', title: 'Get Right', price: 0.99, priceLabel: '$0.99', type: 'single' },
  { id: 'single-hometown', title: 'Hometown', price: 0.99, priceLabel: '$0.99', type: 'single' },
  { id: 'single-ms', title: 'MS', price: 0.99, priceLabel: '$0.99', type: 'single' },
  { id: 'single-if-god-is-a-girl', title: 'If God is a Girl', price: 0.99, priceLabel: '$0.99', type: 'single' },
  { id: 'single-my-fathers-says', title: "My Fathers Says It's So", price: 0.99, priceLabel: '$0.99', type: 'single' },
  { id: 'single-my-very-best-friend', title: 'My Very Best Friend', price: 0.99, priceLabel: '$0.99', type: 'single' },
  { id: 'single-rosie', title: 'Rosie', price: 0.99, priceLabel: '$0.99', type: 'single' },
  { id: 'single-the-one-you-love', title: 'THE ONE YOU LOVE', price: 0.99, priceLabel: '$0.99', type: 'single' },
];
