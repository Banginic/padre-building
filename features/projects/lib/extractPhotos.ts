export function extractPhotos(
  images: { photo: string; photoPublicId: string }[],
): string[] {
  return images.map((image) => image.photo);
}
