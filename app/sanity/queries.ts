import type {PortableTextBlock} from '@portabletext/types'
import {cacheLife, cacheTag} from 'next/cache'
import groq from 'groq'
import {sanityClient} from './client'
import {calculateReadingTime} from './reading-time'

export type SanityArticle = {
  _id: string
  _updatedAt: string
  title: string
  slug: string
  categoryTitle: string
  categoryLabel: string
  categorySlug: string
  description: string
  body: PortableTextBlock[]
  publishedAt: string
  readingTime: string
  imageUrl?: string
  imageAlt?: string
  seoImageUrl?: string
  seoTitle?: string
  seoDescription?: string
  canonicalUrl?: string
  author?: {name: string; slug: string}
}

export type SanityArticleLink = Pick<
  SanityArticle,
  '_id' | 'title' | 'slug' | 'categoryLabel' | 'categorySlug' | 'publishedAt' | 'canonicalUrl'
>

export type SanityLatestArticle = Pick<
  SanityArticle,
  '_id' | 'title' | 'slug' | 'categorySlug' | 'imageUrl' | 'imageAlt'
>

export type SanityAuthor = {
  _id: string
  name: string
  slug: string
  jobTitle?: string
  bio?: string
  portraitUrl?: string
}

export type SanityRedirect = {
  source: string
  destination: string
  status: 'permanent' | 'temporary'
}

const articleFields = groq`{
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  "categoryTitle": category->title,
  "categoryLabel": coalesce(category->navigationTitle, category->title),
  "categorySlug": category->slug.current,
  "description": excerpt,
  body,
  publishedAt,
  "imageUrl": mainImage.asset->url,
  "imageAlt": coalesce(mainImage.alt, title),
  "seoTitle": seo.title,
  "seoDescription": seo.description,
  "seoImageUrl": seo.image.asset->url,
  "canonicalUrl": seo.canonicalUrl,
  "author": author->{name, "slug": slug.current}
}`

function withReadingTime<T extends {body: PortableTextBlock[]}>(article: T): T & {readingTime: string} {
  return {...article, readingTime: calculateReadingTime(article.body)}
}

export async function getSanityArticle(categorySlug: string, slug: string) {
  'use cache'
  cacheLife('minutes')
  cacheTag('sanity-articles', `sanity-article:${categorySlug}/${slug}`)

  const article = await sanityClient.fetch<Omit<SanityArticle, 'readingTime'> | null>(
    groq`*[
      _type == "article" &&
      slug.current == $slug &&
      category->slug.current == $categorySlug &&
      (!defined(publishedAt) || dateTime(publishedAt) <= dateTime(now()))
    ][0]${articleFields}`,
    {categorySlug, slug},
    {perspective: 'published'},
  )
  return article ? withReadingTime(article) : null
}

export async function getPublishedSanityArticles() {
  'use cache'
  cacheLife('minutes')
  cacheTag('sanity-articles')

  const articles = await sanityClient.fetch<Omit<SanityArticle, 'readingTime'>[]>(
    groq`*[
      _type == "article" &&
      defined(slug.current) &&
      defined(category->slug.current) &&
      (!defined(publishedAt) || dateTime(publishedAt) <= dateTime(now()))
    ] | order(publishedAt desc, _updatedAt desc)${articleFields}`,
    {},
    {perspective: 'published'},
  )
  return articles.map(withReadingTime)
}

export async function getPublishedSanityArticleLinks() {
  'use cache'
  cacheLife('minutes')
  cacheTag('sanity-articles')

  const articles = await sanityClient.fetch<SanityArticleLink[]>(
    groq`*[
      _type == "article" &&
      defined(title) &&
      defined(slug.current) &&
      defined(category->slug.current) &&
      defined(publishedAt) &&
      dateTime(publishedAt) <= dateTime(now())
    ] | order(publishedAt desc, _updatedAt desc) {
      _id,
      title,
      "slug": slug.current,
      "categoryLabel": coalesce(category->navigationTitle, category->title),
      "categorySlug": category->slug.current,
      publishedAt,
      "canonicalUrl": seo.canonicalUrl
    }`,
    {},
    {perspective: 'published'},
  )

  const validArticles = articles.filter(
    article =>
      article.slug.trim() === article.slug &&
      article.categorySlug.trim() === article.categorySlug,
  )

  if (validArticles.length !== articles.length) {
    console.warn(
      `Excluded ${articles.length - validArticles.length} published Sanity article link(s) with surrounding whitespace in their slugs.`,
    )
  }

  return validArticles
}

export async function getLatestSanityArticles(
  currentCategorySlug: string,
  currentSlug?: string,
) {
  'use cache'
  cacheLife('minutes')
  cacheTag('sanity-articles')

  return sanityClient.fetch<SanityLatestArticle[]>(
    groq`*[
      _type == "article" &&
      defined(title) &&
      defined(slug.current) &&
      defined(category->slug.current) &&
      (!defined($currentSlug) || category->slug.current != $currentCategorySlug || slug.current != $currentSlug) &&
      (!defined(publishedAt) || dateTime(publishedAt) <= dateTime(now()))
    ] | order(publishedAt desc, _updatedAt desc)[0...5] {
      _id,
      title,
      "slug": slug.current,
      "categorySlug": category->slug.current,
      "imageUrl": mainImage.asset->url,
      "imageAlt": coalesce(mainImage.alt, title)
    }`,
    {currentCategorySlug, currentSlug: currentSlug ?? null},
    {perspective: 'published'},
  )
}

export async function getSanityArticlesInCategory(categorySlug: string) {
  'use cache'
  cacheLife('minutes')
  cacheTag('sanity-articles', `sanity-category:${categorySlug}`)

  const articles = await sanityClient.fetch<Omit<SanityArticle, 'readingTime'>[]>(
    groq`*[
      _type == "article" &&
      category->slug.current == $categorySlug &&
      (!defined(publishedAt) || dateTime(publishedAt) <= dateTime(now()))
    ] | order(publishedAt desc, _updatedAt desc)${articleFields}`,
    {categorySlug},
    {perspective: 'published'},
  )
  return articles.map(withReadingTime)
}

export async function getSanityHomePage() {
  'use cache'
  cacheLife('minutes')
  cacheTag('sanity-homepage', 'sanity-articles')

  const homePage = await sanityClient.fetch<{
    featuredArticle?: Omit<SanityArticle, 'readingTime'>
    seo?: {title?: string; description?: string}
  } | null>(
    groq`*[_type == "homePage" && _id == "homePage"][0]{
      "featuredArticle": featuredArticle->${articleFields},
      "seo": {"title": seo.title, "description": seo.description}
    }`,
    {},
    {perspective: 'published'},
  )
  if (!homePage) return null
  return {
    ...homePage,
    featuredArticle: homePage.featuredArticle ? withReadingTime(homePage.featuredArticle) : undefined,
  }
}

export async function getSanityAuthors() {
  'use cache'
  cacheLife('minutes')
  // Author changes expire this tag through the Sanity webhook.
  cacheTag('sanity-articles')

  return sanityClient.fetch<SanityAuthor[]>(
    groq`*[_type == "author" && defined(name) && defined(slug.current)] | order(_createdAt asc){
      _id,
      name,
      "slug": slug.current,
      jobTitle,
      bio,
      "portraitUrl": portrait.asset->url
    }`,
    {},
    {perspective: 'published'},
  )
}

export async function getPublishedSanityCategories() {
  'use cache'
  cacheLife('minutes')
  cacheTag('sanity-categories', 'sanity-articles')

  return sanityClient.fetch<
    {title: string; slug: string; updatedAt: string}[]
  >(
    groq`*[
      _type == "category" &&
      defined(slug.current)
    ] | order(order asc){
      title,
      "slug": slug.current,
      "updatedAt": _updatedAt
    }`,
    {},
    {perspective: 'published'},
  )
}

export async function getSanityCategory(slug: string) {
  'use cache'
  cacheLife('minutes')
  cacheTag('sanity-categories', `sanity-category:${slug}`)

  return sanityClient.fetch<{
    title: string
    navigationTitle?: string
    slug: string
    description?: string
    seo?: {title?: string; description?: string}
  } | null>(
    groq`*[_type == "category" && slug.current == $slug][0]{
      title,
      navigationTitle,
      "slug": slug.current,
      description,
      "seo": {
        "title": seo.title,
        "description": seo.description
      }
    }`,
    {slug},
    {perspective: 'published'},
  )
}

export async function getSanityRedirect(source: string) {
  'use cache'
  const normalized = source.length > 1 ? source.replace(/\/+$/, '') : source
  const sourceWithSlash = normalized === '/' ? '/' : `${normalized}/`
  cacheLife('max')
  cacheTag('sanity-redirects', `sanity-redirect:${normalized}`)

  return sanityClient.fetch<SanityRedirect | null>(
    groq`*[
      _type == "redirect" &&
      source in [$source, $sourceWithSlash] &&
      enabled == true
    ][0]{source, destination, status}`,
    {source: normalized, sourceWithSlash},
    {perspective: 'published'},
  )
}
