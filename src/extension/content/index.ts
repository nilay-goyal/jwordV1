import { MSG } from '../lib/messaging'
import { parseGeneric } from './adapters/generic'
// import { parseIndeed } from './adapters/indeed' // optional
// import { parseLinkedIn } from './adapters/linkedin' // optional

function routeParser(url: string, doc: Document) {
  // const host = location.hostname
  // if (host.includes('indeed.')) return parseIndeed(doc, url)
  // if (host.includes('linkedin.')) return parseLinkedIn(doc, url)
  return parseGeneric(doc, url)
}

function scrapeAndSend() {
  const job = routeParser(location.href, document)
  if (job) {
    chrome.runtime.sendMessage({ type: MSG.JOB_SCRAPED, payload: job })
  }
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg?.type === MSG.REQUEST_SCRAPE) {
    scrapeAndSend()
  }
})

// Option A: auto-scrape on job-like URLs (tweak as desired)
if (/job|careers|work|position/i.test(location.pathname + location.href)) {
  scrapeAndSend()
}
