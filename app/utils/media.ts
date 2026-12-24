export function mediaUrl(path?: string | null): string {
  if (!path) return ''
  if (/^(https?:)?\/\//.test(path) || path.startsWith('/') || path.startsWith('data:')) return path
  return `/images/${path}`
}

export function largeMediaUrl(path?: string | null): string {
  return mediaUrl(path?.replace(/-720\.webp$/, '-1440.webp'))
}

export function gallerySrcSet(slug: string): string {
  return `/images/gallery/${slug}-720.webp 720w, /images/gallery/${slug}-1440.webp 1440w`
}

export function galleryImageUrl(slug: string, size: '720' | '1440' = '720'): string {
  return `/images/gallery/${slug}-${size}.webp`
}
