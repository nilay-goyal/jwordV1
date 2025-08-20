export type JobInfo = {
  id?: string            // uuid (filled by backend or locally)
  url: string
  title?: string
  company?: string
  location?: string
  salary?: string
  postedAt?: string      // ISO
  description?: string
  source?: string        // 'indeed', 'linkedin', 'generic'...
  scrapedAt: string      // ISO
}
