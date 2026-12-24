import type {PortableTextBlock} from '@portabletext/types'

const WORDS_PER_MINUTE = 200

export function calculateReadingTime(body: PortableTextBlock[] = []) {
  const text = body.flatMap((block) => {
    if ('children' in block && Array.isArray(block.children)) {
      return block.children.flatMap((child) => 'text' in child && typeof child.text === 'string' ? [child.text] : [])
    }
    return []
  }).join(' ')
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE))} min lexim`
}
