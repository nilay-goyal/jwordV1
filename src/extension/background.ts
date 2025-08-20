import { MSG } from './lib/messaging'
import { addJob } from './lib/storage'
import type { JobInfo } from './lib/schema'
// import { pushToCloud } from './lib/supabase' // if using cloud

chrome.runtime.onMessage.addListener((message, _sender) => {
  (async () => {
    if (message?.type === MSG.JOB_SCRAPED) {
      const job: JobInfo = message.payload
      await addJob(job)
      // Optional cloud sync (non-blocking best-effort)
      // try { await pushToCloud(job) } catch (e) { console.warn('Cloud sync failed', e) }
    }
  })()
  // must return false for async (we're not using sendResponse)
  return false
})
