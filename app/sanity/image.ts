const sanityCdn = 'https://cdn.sanity.io/images/'
const defaultWidths = [320, 480, 640, 800, 1080, 1400]

function resize(url: string, width: number) {
  return `${url}?w=${width}&fit=max&auto=format&q=75`
}

/**
 * Responsive <img> attributes for a Sanity image. The original dimensions come
 * from the asset filename (…-1344x756.jpg). Other URLs are returned unchanged.
 */
export function sanityImageProps(url: string, widths = defaultWidths) {
  if (!url.startsWith(sanityCdn)) return {src: url}

  const dimensions = url.match(/-(\d+)x(\d+)\.\w+$/)

  return {
    srcSet: widths.map((width) => `${resize(url, width)} ${width}w`).join(', '),
    src: resize(url, 800),
    ...(dimensions && {
      width: Number(dimensions[1]),
      height: Number(dimensions[2]),
    }),
  }
}
