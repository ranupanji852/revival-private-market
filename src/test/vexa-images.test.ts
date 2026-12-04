import { describe, expect, it } from 'vitest';
import { resolveVexaImage } from '@/features/vexa/lib/images';

describe('Original image matching', () => {
  it('maps the original MLVX7359 screenshot to its own stored image', () => {
    const image = resolveVexaImage('/assets/img/f7944886147e_12b148aa8-MLVX7359.png');
    expect(image).toMatch(/^\/__l5e\/assets-v1\//);
    expect(image?.endsWith('/f7944886147e_12b148aa8-MLVX7359.png')).toBe(true);
  });

  it('does not substitute an unrelated image for an unknown screenshot', () => {
    expect(resolveVexaImage('/assets/img/nonexistent-account.png')).toBeUndefined();
  });

  it('preserves existing hosted image URLs', () => {
    const image = '/__l5e/assets-v1/existing/game.webp';
    expect(resolveVexaImage(image)).toBe(image);
  });
});