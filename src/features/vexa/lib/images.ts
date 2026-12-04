type AssetPointer = { original_filename: string; url: string };

// Keep source filenames as the identity: account screenshots must never be
// inferred from titles, game categories, or another listing's image.
const assets = import.meta.glob<AssetPointer>('/src/assets/*.asset.json', {
  eager: true,
  import: 'default',
});
const sourceImages = new Map(
  Object.values(assets).map((asset) => [
    `/assets/img/${asset.original_filename}`,
    asset.url,
  ]),
);

export function resolveVexaImage(src: string | null | undefined): string | undefined {
  if (!src) return undefined;
  if (src.startsWith('/assets/img/')) return sourceImages.get(src);
  return src;
}