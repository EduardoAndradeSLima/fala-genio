export type LocalProfile = {
  displayName: string;
  avatarId: string;
  captions: boolean;
  reducedMotion: boolean;
};

export const PROFILE_STORAGE_KEY = 'ciencia-delas-profile-v1';

export const DEFAULT_PROFILE: LocalProfile = {
  displayName: '',
  avatarId: 'katherine-johnson',
  captions: true,
  reducedMotion: false,
};

const AVATAR_IDS = new Set([
  'marie-curie',
  'ada-lovelace',
  'katherine-johnson',
  'rosalind-franklin',
  'chien-shiung-wu',
  'tu-youyou',
  'dorothy-hodgkin',
  'jane-goodall',
  'vera-rubin',
  'bertha-lutz',
  'nise-da-silveira',
  'johanna-dobereiner',
]);

export function normalizeProfile(value: unknown): LocalProfile {
  if (!value || typeof value !== 'object') return DEFAULT_PROFILE;
  const candidate = value as Partial<LocalProfile>;
  return {
    displayName: typeof candidate.displayName === 'string' ? candidate.displayName.slice(0, 60) : '',
    avatarId: typeof candidate.avatarId === 'string' && AVATAR_IDS.has(candidate.avatarId) ? candidate.avatarId : DEFAULT_PROFILE.avatarId,
    captions: typeof candidate.captions === 'boolean' ? candidate.captions : DEFAULT_PROFILE.captions,
    reducedMotion: typeof candidate.reducedMotion === 'boolean' ? candidate.reducedMotion : DEFAULT_PROFILE.reducedMotion,
  };
}
