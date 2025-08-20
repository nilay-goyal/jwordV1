import type { JobInfo } from '../../lib/schema'

export function parseGeneric(doc: Document, url: string): JobInfo | null {
  // Try very broad selectors as a fallback
  const title = doc.querySelector('h1, h2')?.textContent?.trim() || undefined
  const company = doc.querySelector('[data-company], .company, [itemprop="hiringOrganization"]')?.textContent?.trim() || undefined
  const location = doc.querySelector('[data-location], .location, [itemprop="jobLocation"]')?.textContent?.trim() || undefined
  const salary = doc.querySelector('[data-salary], .salary, [itemprop="baseSalary"]')?.textContent?.trim() || undefined
  const descEl = doc.querySelector('[data-description], .job-description, [itemprop="description"]') || doc.querySelector('article, main')
  const description = descEl?.textContent?.trim().slice(0, 5000)
  
  if (!title && !company) return null

  return {
    url,
    title,
    company,
    location,
    salary,
    description,
    source: new URL(url).hostname,
    scrapedAt: new Date().toISOString()
  }
}
