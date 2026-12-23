import { cache } from 'react'
import { createBucketClient } from '@cosmicjs/sdk'
import { getCosmic } from '@/lib/cosmic-preview'
import type { CaseStudy, CosmicFile, Service, TeamMember, Testimonial } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

const PROPS = ['id', 'title', 'slug', 'type', 'metadata', 'created_at', 'modified_at', 'published_at']

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && 'value' in field) return String((field as { value: unknown }).value)
  if (typeof field === 'object' && 'key' in field) return String((field as { key: unknown }).key)
  return ''
}

export function getDateValue(item: { published_at?: string | null; modified_at?: string | null; created_at?: string | null }): number {
  const raw = item.published_at || item.modified_at || item.created_at
  const time = raw ? Date.parse(raw) : NaN
  return Number.isNaN(time) ? 0 : time
}

export function imageUrl(file: CosmicFile | undefined, width: number, height: number): string | undefined {
  if (!file?.imgix_url) return undefined
  return `${file.imgix_url}?w=${width}&h=${height}&fit=crop&auto=format,compress`
}

// Handles single or multiple relationships, ignoring unresolved ids
export function toList<T extends { id: string }>(value: T | T[] | string | string[] | null | undefined): T[] {
  const list: unknown[] = Array.isArray(value) ? value : value ? [value] : []
  return list.filter((item): item is T => typeof item === 'object' && item !== null && 'id' in item)
}

export function isRelated(value: unknown, id: string): boolean {
  const list: unknown[] = Array.isArray(value) ? value : [value]
  return list.some(
    (item) => item === id || (typeof item === 'object' && item !== null && 'id' in item && item.id === id)
  )
}

async function findObjects<T>(type: string): Promise<T[]> {
  const { cosmic: client, previewToken } = await getCosmic()
  try {
    const query = client.objects.find({ type }).props(PROPS).depth(1)
    const response = previewToken ? await query.status('any') : await query
    return response.objects as T[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error(`Failed to fetch ${type}`)
  }
}

async function findObject<T>(type: string, slug: string): Promise<T | null> {
  const { cosmic: client, previewToken } = await getCosmic()
  try {
    const query = client.objects.findOne({ type, slug }).props(PROPS).depth(1)
    const response = previewToken ? await query.status('any') : await query
    return response.object as T
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error(`Failed to fetch ${type}`)
  }
}

export const getServices = cache(() => findObjects<Service>('services'))
export const getService = cache((slug: string) => findObject<Service>('services', slug))
export const getTeam = cache(() => findObjects<TeamMember>('team-members'))
export const getTestimonials = cache(() => findObjects<Testimonial>('testimonials'))
export const getCaseStudies = cache(async () => {
  const items = await findObjects<CaseStudy>('case-studies')
  return [...items].sort((a, b) => getDateValue(b) - getDateValue(a))
})
export const getCaseStudy = cache((slug: string) => findObject<CaseStudy>('case-studies', slug))