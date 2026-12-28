import {
  getPublishedSanityArticleLinks,
  getPublishedSanityCategories,
} from '../sanity/queries'

const siteUrl = 'https://koloseum.net'
const maxArticles = 20

function link(title: string, path: string, note?: string) {
  const label = title.replace(/\s+/g, ' ').trim().replace(/[[\]\\]/g, '\\$&')
  return `- [${label}](${siteUrl}${path})${note ? `: ${note}` : ''}`
}

/** Markdown guide to the site for AI tools, see https://llmstxt.org. */
export async function GET() {
  const [categories, articles] = await Promise.all([
    getPublishedSanityCategories(),
    getPublishedSanityArticleLinks(),
  ])

  const body = `# Koloseum

> Koloseum është portal informativ në gjuhën shqipe që sjell lajme, analiza dhe zhvillime nga Shqipëria, Kosova dhe bota.

## Faqet kryesore

${[
  link('Kreu', '/', 'lajmet kryesore'),
  link('Lajme', '/lajme', 'të gjitha lajmet, nga më të rejat'),
  link('Rreth nesh', '/rreth-nesh', 'kush jemi dhe parimet editoriale'),
  link('Redaksia', '/redaksia'),
  link('Politika editoriale', '/politika-editoriale', 'verifikimi, burimet dhe korrigjimet'),
  link('Kontakt', '/kontakt'),
  link('Politika e Privatësisë', '/privatesia'),
  link('Termat dhe Kushtet', '/termat-dhe-kushtet'),
].join('\n')}

## Kategoritë

${categories.map((category) => link(category.title, `/${category.slug}`)).join('\n')}

## Lajmet e fundit

${articles
  .slice(0, maxArticles)
  .map((article) =>
    link(
      article.title,
      `/${article.categorySlug}/${article.slug}`,
      `${article.categoryLabel}, ${article.publishedAt.slice(0, 10)}`,
    ),
  )
  .join('\n')}

## Optional

${[
  link('Sitemap', '/sitemap.xml', 'të gjitha faqet'),
  link('Sitemap i lajmeve', '/sitemap-news.xml', 'lajmet e 48 orëve të fundit'),
].join('\n')}
`

  return new Response(body, {
    headers: {'Content-Type': 'text/plain; charset=utf-8'},
  })
}
