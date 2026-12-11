import type { PlatformId } from '../components/PlatformIcon';

export type PageRoute = 'home' | 'music' | 'about' | 'connect';

export interface VerifiedTrack {
  id: string;
  rank: string;
  title: string;
  revisionId: string;
  plays: number;
  duration: string;
  coverUrl: string;
  note?: string;
}

export interface AlbumTrackItem {
  number: string;
  title: string;
  album: string;
}

export interface PlatformItem {
  id: PlatformId;
  name: string;
  summary: string;
  detailCopy: string;
  url: string;
  actionLabel: string;
  handle: string;
}

export interface MilestoneItem {
  date: string;
  title: string;
  description: string;
}

export const ARTIST_IMAGES = {
  portrait: 'https://bl-prod-images.azureedge.net/v1.0/users/f50fb73e-0c5c-49c8-8fc6-0213d9dc7a5d',
  trinityAlbum: 'https://bl-prod-images.azureedge.net/v1.3/albums/07f78af2-540f-4cb5-9836-791941602dab/',
  mamasMama: 'https://images.cdn.bandlab.com/v1.0/songs/559aab26-69d1-499c-b60f-ba3dca891c66/',
  halloween25: 'https://images.cdn.bandlab.com/v1.0/songs/2423733e-950e-4fbf-b9da-3a02c384800c/',
} as const;

export const ARTIST_PROFILE = {
  name: 'camden damden',
  displayName: 'CAMDEN DAMDEN',
  handle: '@qu33n_alienator',
  instagramHandle: '@camdendamden',
  facebookHandle: 'Camden2k3',
  location: 'Missoula, MT, USA',
  origin: 'Dallesport, WA',
  memberSince: '8 Jan 2018',
  quote: "I play too much guitar. I suppose this app amounts to my life's works. Lmk",
  tagline: 'Guitarist · Songwriter · Bass Player · Lo-Fi Home Recordings',
  bandlabUrl: 'https://www.bandlab.com/qu33n_alienator',
  instagramUrl: 'https://www.instagram.com/camdendamden',
  facebookUrl: 'https://www.facebook.com/Camden2k3',
  soundcloudUrl: 'https://soundcloud.com/camden-damden',
  reverbnationUrl: 'https://www.reverbnation.com/camdendamden',
  stats: [
    { key: 'followers', label: 'BandLab Followers', numericValue: 206, displayValue: '206' },
    { key: 'plays', label: 'Total Plays', numericValue: 2236, displayValue: '2,236' },
    { key: 'tracks', label: 'Published Tracks', numericValue: 39, displayValue: '39' },
    { key: 'since', label: 'Member Since', numericValue: null, displayValue: '8 Jan 2018' },
  ],
} as const;

export const NEWEST_TRACK = {
  id: 'dont-swear',
  title: "DON'T SWEAR",
  releaseDate: '3 Dec 2026',
  subtitle: 'Newest Track · Released 3 Dec 2026',
  url: ARTIST_PROFILE.bandlabUrl,
} as const;

export const TOP_TRACKS: VerifiedTrack[] = [
  {
    id: 'different-view',
    rank: '01',
    title: 'different view',
    revisionId: 'bcb75f4a-5ced-eb11-b563-501ac5b31db1',
    plays: 213,
    duration: '1:05',
    coverUrl: ARTIST_IMAGES.portrait,
  },
  {
    id: 'mamas-mama',
    rank: '02',
    title: "mama's mama",
    revisionId: 'ddfd073d-1f58-ee11-9937-000d3a41ec2a',
    plays: 169,
    duration: '2:32',
    coverUrl: ARTIST_IMAGES.mamasMama,
  },
  {
    id: 'kayla',
    rank: '03',
    title: 'kayla',
    revisionId: 'bd6b9b4d-dd4b-eb11-a607-0050f28a2802',
    plays: 121,
    duration: '0:56',
    coverUrl: ARTIST_IMAGES.portrait,
  },
  {
    id: 'ultimate-homie',
    rank: '04',
    title: 'ultimate homie',
    revisionId: '4bdc0f85-0f5d-eb11-a607-0050f28a2802',
    plays: 115,
    duration: '3:09',
    coverUrl: ARTIST_IMAGES.portrait,
  },
  {
    id: 'halloween-25',
    rank: '05',
    title: 'Halloween 25',
    revisionId: 'b076f91e-51f4-f011-8d4d-002248444940',
    plays: 114,
    duration: '10:59',
    coverUrl: ARTIST_IMAGES.halloween25,
  },
  {
    id: 'ultimate-homie-042623',
    rank: '06',
    title: 'Ultimate Homie 04/26/23',
    revisionId: 'af31df3b-0c92-f011-b480-6045bd35f0e2',
    plays: 105,
    duration: '3:04',
    coverUrl: ARTIST_IMAGES.portrait,
  },
  {
    id: 'less-another-challenging-youngster',
    rank: '07',
    title: 'Less Another Challenging Youngster',
    revisionId: '6da6baff-0b92-f011-b480-6045bd35f0e2',
    plays: 103,
    duration: '3:31',
    coverUrl: ARTIST_IMAGES.portrait,
  },
  {
    id: 'dkmb',
    rank: '08',
    title: 'dkmb',
    revisionId: '3ba0bf7d-9b18-ec11-981f-a04a5e798978',
    plays: 101,
    duration: '0:54',
    coverUrl: ARTIST_IMAGES.portrait,
    note: 'Listed on BandLab as "Untitled"',
  },
  {
    id: 'demonic-harmonic',
    rank: '09',
    title: 'demonic harmonic',
    revisionId: 'e360da35-2b93-f011-b480-6045bd35f0e2',
    plays: 81,
    duration: '1:15',
    coverUrl: ARTIST_IMAGES.portrait,
  },
  {
    id: 'soft-target',
    rank: '10',
    title: 'soft target',
    revisionId: '30d956c0-ad7a-ec11-94f6-a04a5e79a6b8',
    plays: 77,
    duration: '2:17',
    coverUrl: ARTIST_IMAGES.portrait,
  },
];

const HEARTS_IN_MISSOULA_TITLES = [
  'different view',
  "mama's mama",
  'Ultimate Homie (at albertsons)',
  'HoneyBabyBare',
  "that's my baby",
  'soft target',
  "don't kill my baby",
  'less another challenging youngster',
  'absolute chaos',
  'Cameo. written by ellie bean',
  '4 d1FF3Ren+ view',
  'mm pattee',
] as const;

export const HEARTS_IN_MISSOULA_ALBUM = {
  title: 'Hearts in Missoula',
  releaseDate: '16 Apr 2022',
  genre: 'Rock',
  format: 'Free Download',
  trackCount: 12,
  description:
    "Camden Damden's 12-track Rock album, anchored by its monochrome “TRINITY” mushroom-cloud cover and rooted in Missoula, Montana.",
  tracks: HEARTS_IN_MISSOULA_TITLES.map((title, idx): AlbumTrackItem => ({
    number: String(idx + 1).padStart(2, '0'),
    title,
    album: 'Hearts in Missoula',
  })),
};

export const GENRES = ['Rock', 'Funk', 'Metal', 'Other'] as const;
export const TALENTS = ['Guitarist', 'Songwriter', 'Bass Player'] as const;

export const INFLUENCES = [
  'Primus',
  'System Of A Down',
  'Tool',
  'Korn',
  'Slayer',
  'Elvis Presley',
  'Ghost',
  'Victor Wooten',
] as const;

export const ARCHIVE_MILESTONES: MilestoneItem[] = [
  {
    date: '8 Jan 2018',
    title: 'Joined BandLab',
    description: 'Started @qu33n_alienator archive.',
  },
  {
    date: '16 Apr 2022',
    title: 'Hearts in Missoula',
    description: '12-track Rock album, free download.',
  },
  {
    date: '04/26/23',
    title: 'Ultimate Homie 04/26/23',
    description: '105 plays on BandLab.',
  },
  {
    date: '3 Dec 2026',
    title: "DON'T SWEAR",
    description: 'Newest track release.',
  },
];

export const VERIFIED_PLATFORMS: PlatformItem[] = [
  {
    id: 'bandlab',
    name: 'BandLab',
    summary: '@qu33n_alienator · 39 tracks',
    detailCopy:
      "206 followers · 2,236 plays · 39 tracks · Member since 8 Jan 2018. Home to newest single “DON'T SWEAR” (3 Dec 2026).",
    url: ARTIST_PROFILE.bandlabUrl,
    actionLabel: 'Open BandLab',
    handle: '@qu33n_alienator',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    summary: '@camdendamden',
    detailCopy: 'Primary social handle for reaching camden damden directly.',
    url: ARTIST_PROFILE.instagramUrl,
    actionLabel: 'Open @camdendamden',
    handle: '@camdendamden',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    summary: 'facebook.com/Camden2k3',
    detailCopy: 'Verified Facebook profile for camden damden.',
    url: ARTIST_PROFILE.facebookUrl,
    actionLabel: 'Open Facebook',
    handle: 'facebook.com/Camden2k3',
  },
  {
    id: 'soundcloud',
    name: 'SoundCloud',
    summary: 'soundcloud.com/camden-damden · 8 tracks',
    detailCopy: 'Verified SoundCloud archive featuring 8 uploaded tracks from camden damden.',
    url: ARTIST_PROFILE.soundcloudUrl,
    actionLabel: 'Open SoundCloud',
    handle: 'camden-damden',
  },
  {
    id: 'reverbnation',
    name: 'ReverbNation',
    summary: 'reverbnation.com/camdendamden · 10 fans',
    detailCopy: 'Verified ReverbNation artist profile with 10 fans.',
    url: ARTIST_PROFILE.reverbnationUrl,
    actionLabel: 'Open ReverbNation',
    handle: 'camdendamden',
  },
];

export function getBandLabEmbedUrl(revisionId: string): string {
  return `https://www.bandlab.com/embed/?id=${revisionId}`;
}
