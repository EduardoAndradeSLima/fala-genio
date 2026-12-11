import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { filterScientists, scientists } from '../app/data/scientists';

describe('busca e filtros', () => {
  it('busca por nome e tags', () => {
    expect(filterScientists({ query: 'Katherine' }).map((item) => item.id)).toEqual(['katherine-johnson']);
    expect(filterScientists({ query: 'DNA' }).map((item) => item.id)).toContain('rosalind-franklin');
  });

  it('combina área, período e região', () => {
    const results = filterScientists({ area: 'Psiquiatria', period: 'Século XX', region: 'Brasil' });
    expect(results.map((item) => item.id)).toEqual(['nise-da-silveira']);
  });

  it('oferece os doze perfis completos e fontes válidas', () => {
    expect(scientists).toHaveLength(12);
    for (const scientist of scientists) {
      expect(scientist.biography.length).toBeGreaterThan(80);
      expect(scientist.sources[0].url).toMatch(/^https:\/\//);
      expect(scientist.image).toMatch(/^\/scientists\/.+\.webp$/);
      expect(existsSync(join(process.cwd(), 'public', scientist.image.slice(1)))).toBe(true);
      expect(scientist.imageSource).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
      expect(scientist.imageLicense.length).toBeGreaterThan(4);
      expect(scientist.alt.length).toBeGreaterThan(20);
      expect(scientist.timeline.length).toBeGreaterThan(1);
    }
  });
});
