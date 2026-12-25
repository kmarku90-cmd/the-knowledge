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
  noIndex: boolean
  author?: {name: string; slug: string}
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
  "imageUrl": coalesce(mainImage.asset->url, externalImageUrl),
  "imageAlt": coalesce(mainImage.alt, title),
  "seoTitle": seo.title,
  "seoDescription": seo.description,
  "seoImageUrl": seo.image.asset->url,
  "canonicalUrl": seo.canonicalUrl,
  "noIndex": seo.noIndex == true,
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
    latestNewsDescription?: string
    featuredImageUrl?: string
    featuredExcerpt?: string
    featuredArticle?: Omit<SanityArticle, 'readingTime'>
    featuredHeadline?: string
    latestArticles?: Omit<SanityArticle, 'readingTime'>[]
    editorialTitle?: string
    editorialLinkLabel?: string
    editorialLinkUrl?: string
    seo?: {title?: string; description?: string}
  } | null>(
    groq`*[_type == "homePage" && _id == "homePage"][0]{
      latestNewsDescription,
      featuredHeadline,
      featuredImageUrl,
      featuredExcerpt,
      "featuredArticle": featuredArticle->${articleFields},
      "latestArticles": array::compact(latestArticles[]->${articleFields}),
      editorialTitle,
      editorialLinkLabel,
      editorialLinkUrl,
      "seo": {"title": seo.title, "description": seo.description}
    }`,
    {},
    {perspective: 'published'},
  )
  if (!homePage) return null
  return {
    ...homePage,
    featuredArticle: homePage.featuredArticle ? withReadingTime(homePage.featuredArticle) : undefined,
    latestArticles: homePage.latestArticles?.map(withReadingTime),
  }
}

export async function getPublishedSanityCategories() {
  'use cache'
  cacheLife('minutes')
  cacheTag('sanity-categories', 'sanity-articles')

  return sanityClient.fetch<
    {title: string; slug: string; updatedAt: string; noIndex: boolean}[]
  >(
    groq`*[
      _type == "category" &&
      defined(slug.current) &&
      seo.noIndex != true
    ] | order(order asc){
      title,
      "slug": slug.current,
      "updatedAt": _updatedAt,
      "noIndex": seo.noIndex == true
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
    seo?: {
      title?: string
      description?: string
      canonicalUrl?: string
      noIndex: boolean
    }
  } | null>(
    groq`*[_type == "category" && slug.current == $slug][0]{
      title,
      navigationTitle,
      "slug": slug.current,
      description,
      "seo": {
        "title": seo.title,
        "description": seo.description,
        "canonicalUrl": seo.canonicalUrl,
        "noIndex": seo.noIndex == true
      }
    }`,
    {slug},
    {perspective: 'published'},
  )
}

export async function getSanityRedirect(source: string) {
  'use cache'
  cacheLife('max')
  cacheTag('sanity-redirects', `sanity-redirect:${source}`)

  return sanityClient.fetch<SanityRedirect | null>(
    groq`*[
      _type == "redirect" &&
      source == $source &&
      enabled == true
    ][0]{source, destination, status}`,
    {source},
    {perspective: 'published'},
  )
}
