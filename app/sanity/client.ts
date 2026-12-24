import {createClient} from '@sanity/client'

export const sanityClient = createClient({
  projectId: '9epfh6f6',
  dataset: 'production',
  apiVersion: '2026-12-24',
  useCdn: false,
})
