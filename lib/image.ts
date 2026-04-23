interface ImageParams {
  width?: number
  height?: number
  fit?: 'cover' | 'contain' | 'inside' | 'outside'
  quality?: number
  format?: 'webp' | 'jpg' | 'png'
}

export function getImageUrl(fileId: string | null, params?: ImageParams): string {
  if (!fileId) return '/placeholder.jpg'
  const base = process.env.NEXT_PUBLIC_DIRECTUS_URL ?? process.env.DIRECTUS_URL ?? ''
  const url = new URL(`${base}/assets/${fileId}`)
  if (params?.width)   url.searchParams.set('width',   String(params.width))
  if (params?.height)  url.searchParams.set('height',  String(params.height))
  if (params?.fit)     url.searchParams.set('fit',     params.fit)
  if (params?.quality) url.searchParams.set('quality', String(params.quality))
  if (params?.format)  url.searchParams.set('format',  params.format)
  return url.toString()
}
