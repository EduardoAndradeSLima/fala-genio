import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { shortVideos } from '../app/data/videos';

describe('vídeos editoriais', () => {
  it('possui seis mídias locais com legendas e pôsteres', () => {
    expect(shortVideos).toHaveLength(6);
    for (const video of shortVideos) {
      for (const asset of [video.src, video.captions, video.poster]) {
        expect(existsSync(join(process.cwd(), 'public', asset.slice(1)))).toBe(true);
      }
      expect(video.audio).toContain('legendas');
    }
  });
});
