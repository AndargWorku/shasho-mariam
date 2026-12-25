export function mediaUrl(path?: string | null): string {
  if (!path) return ''
  if (/^(https?:)?\/\//.test(path) || path.startsWith('/') || path.startsWith('data:')) return path
  return `/images/${path}`
}

export function gallerySrcSet(slug: string): string {
  return `/images/gallery/${slug}-720.webp 720w, /images/gallery/${slug}-1440.webp 1440w`
}

export function galleryImageUrl(slug: string, size: '720' | '1440' = '720'): string {
  return `/images/gallery/${slug}-${size}.webp`
}

/** Small (720w) variant of a gallery image path, whatever size the content references. */
export function smallMediaUrl(path?: string | null): string {
  return mediaUrl(path?.replace(/-1440\.webp$/, '-720.webp'))
}

/** srcset for gallery images that exist in 720w and 1440w; undefined for any other file. */
export function mediaSrcSet(path?: string | null): string | undefined {
  const match = path?.match(/^(gallery\/.+)-(?:720|1440)\.webp$/)
  if (!match) return undefined
  return `/images/${match[1]}-720.webp 720w, /images/${match[1]}-1440.webp 1440w`
}
