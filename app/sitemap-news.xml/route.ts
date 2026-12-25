import {getPublishedSanityArticleLinks} from '../sanity/queries'

const siteUrl = 'https://koloseum.net'
const newsNamespace = 'http://www.google.com/schemas/sitemap-news/0.9'
const sitemapNamespace = 'http://www.sitemaps.org/schemas/sitemap/0.9'
const maxAge = 48 * 60 * 60 * 1000

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function getCanonicalUrl(article: Awaited<ReturnType<typeof getPublishedSanityArticleLinks>>[number]) {
  const path = `/${article.categorySlug}/${article.slug}`
  const canonicalUrl = new URL(article.canonicalUrl?.trim() || path, siteUrl)

  if (canonicalUrl.protocol !== 'https:' || canonicalUrl.origin !== siteUrl) {
    return null
  }

  return canonicalUrl.toString()
}

export async function GET() {
  const now = Date.now()
  const cutoff = now - maxAge
  const articles = await getPublishedSanityArticleLinks()
  const recentArticles = articles
    .flatMap((article) => {
      if (!/(?:Z|[+-]\d{2}:\d{2})$/i.test(article.publishedAt)) {
        return []
      }

      const publishedAt = Date.parse(article.publishedAt)
      if (!Number.isFinite(publishedAt) || publishedAt < cutoff || publishedAt > now) {
        return []
      }

      const loc = getCanonicalUrl(article)
      if (!loc) return []

      return [{article, loc, publishedAt}]
    })
    .sort((first, second) => second.publishedAt - first.publishedAt)
    .slice(0, 1000)

  const entries = recentArticles
    .map(
      ({article, loc}) => `  <url>
    <loc>${escapeXml(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>Koloseum</news:name>
        <news:language>sq</news:language>
      </news:publication>
      <news:publication_date>${escapeXml(article.publishedAt)}</news:publication_date>
      <news:title>${escapeXml(article.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="${sitemapNamespace}" xmlns:news="${newsNamespace}">
${entries}
</urlset>`

  return new Response(xml, {
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/xml; charset=utf-8',
    },
  })
}
