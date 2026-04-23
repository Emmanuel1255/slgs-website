import { createDirectus, rest, staticToken, createItem } from '@directus/sdk'
import type { ContactEnquiry } from '@/types/directus'

const directusWrite = createDirectus(process.env.DIRECTUS_URL!)
  .with(staticToken(process.env.DIRECTUS_WRITE_TOKEN!))
  .with(rest())

export async function createEnquiry(data: Omit<ContactEnquiry, 'id' | 'status' | 'date_created'>) {
  return directusWrite.request(createItem('contact_enquiries', data))
}
