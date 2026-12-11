import { describe, expect, it } from 'vitest';
import { DEFAULT_PROFILE, normalizeProfile } from '../lib/profile';

describe('perfil e preferências', () => {
  it('preserva apenas avatares e tipos válidos', () => {
    const restored = normalizeProfile({ displayName: 'Eduardo', avatarId: 'marie-curie', captions: false, reducedMotion: true });
    expect(restored).toEqual({ displayName: 'Eduardo', avatarId: 'marie-curie', captions: false, reducedMotion: true });
  });

  it('recupera padrões seguros para dados inválidos', () => {
    const restored = normalizeProfile({ avatarId: '../arquivo', captions: 'sim' });
    expect(restored.avatarId).toBe(DEFAULT_PROFILE.avatarId);
    expect(restored.captions).toBe(true);
  });
});
