import type { JobInfo } from './schema'

const KEY = 'jobs'

export async function getJobs(): Promise<JobInfo[]> {
  const r = await chrome.storage.local.get(KEY)
  return (r[KEY] as JobInfo[]) || []
}

export async function addJob(job: JobInfo) {
  const jobs = await getJobs()
  jobs.unshift(job)
  await chrome.storage.local.set({ [KEY]: jobs })
}

export async function clearJobs() {
  await chrome.storage.local.set({ [KEY]: [] })
}
