import { describe, expect, it } from 'vitest';
import accounts from '@/features/vexa/data/allAccounts.json';
import catalog from '@/features/vexa/data/fullCatalog.json';
import { resolveVexaImage } from '@/features/vexa/lib/images';

function sourceImagePaths(value: unknown): string[] {
  if (typeof value === 'string') {
    return value.startsWith('/assets/img/') ? [value] : [];
  }
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(sourceImagePaths);
  }
  return [];
}

describe('Recovered source image coverage', () => {
  it('resolves every missing account photo without changing its source identity', () => {
    const paths = [...new Set(sourceImagePaths(accounts))];
    expect(paths).toHaveLength(394);
    for (const path of paths) {
      const image = resolveVexaImage(path);
      expect(image, path).toMatch(/^\/__l5e\/assets-v1\//);
      expect(image?.split('/').at(-1), path).toBe(path.split('/').at(-1));
    }
  });

  it('resolves every missing catalog image to its exact original file', () => {
    const paths = [...new Set(sourceImagePaths(catalog))];
    expect(paths).toHaveLength(294);
    for (const path of paths) {
      const image = resolveVexaImage(path);
      expect(image, path).toMatch(/^\/__l5e\/assets-v1\//);
      expect(image?.split('/').at(-1), path).toBe(path.split('/').at(-1));
    }
  });
});