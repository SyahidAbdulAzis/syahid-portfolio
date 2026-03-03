/**
 * Klien Contentful untuk fetch data portfolio.
 * Konfigurasi environment variables: VITE_CONTENTFUL_SPACE_ID, VITE_CONTENTFUL_ACCESS_TOKEN
 */

const SPACE_ID = import.meta.env.VITE_CONTENTFUL_SPACE_ID
const ACCESS_TOKEN = import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN
const BASE_URL = 'https://cdn.contentful.com'

export async function fetchEntries<T>(contentType: string): Promise<T[]> {
  if (!SPACE_ID || !ACCESS_TOKEN) {
    return []
  }
  const res = await fetch(
    `${BASE_URL}/spaces/${SPACE_ID}/environments/master/entries?content_type=${contentType}&access_token=${ACCESS_TOKEN}`
  )
  const data = await res.json()
  return data.items ?? []
}
