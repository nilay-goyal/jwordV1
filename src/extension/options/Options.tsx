import { useState, useEffect } from 'react'
import { getJobs, clearJobs } from '../lib/storage'
import type { JobInfo } from '../lib/schema'

export default function Options() {
  const [jobs, setJobs] = useState<JobInfo[]>([])
  const [exportData, setExportData] = useState('')

  useEffect(() => {
    loadJobs()
  }, [])

  const loadJobs = async () => {
    try {
      const savedJobs = await getJobs()
      setJobs(savedJobs)
      setExportData(JSON.stringify(savedJobs, null, 2))
    } catch (error) {
      console.error('Error loading jobs:', error)
    }
  }

  const handleClearAll = async () => {
    if (confirm('Are you sure you want to clear all saved jobs?')) {
      try {
        await clearJobs()
        setJobs([])
        setExportData('[]')
      } catch (error) {
        console.error('Error clearing jobs:', error)
      }
    }
  }

  const handleExport = () => {
    const blob = new Blob([exportData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `job-tracker-export-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Job Tracker Options</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-semibold mb-3">Saved Jobs ({jobs.length})</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {jobs.length === 0 ? (
                <p className="text-gray-500">No jobs saved yet.</p>
              ) : (
                jobs.map((job, index) => (
                  <div key={index} className="border border-gray-200 rounded p-3">
                    <div className="font-medium">{job.title || 'No title'}</div>
                    <div className="text-gray-600">{job.company || 'No company'}</div>
                    <div className="text-sm text-gray-500">
                      {job.source} • {new Date(job.scrapedAt).toLocaleDateString()}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-semibold mb-3">Actions</h2>
            <div className="space-y-2">
              <button
                onClick={handleExport}
                className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
                disabled={jobs.length === 0}
              >
                Export Jobs as JSON
              </button>
              <button
                onClick={handleClearAll}
                className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
                disabled={jobs.length === 0}
              >
                Clear All Jobs
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="text-lg font-semibold mb-3">Export Preview</h2>
            <textarea
              value={exportData}
              readOnly
              className="w-full h-96 p-3 border border-gray-300 rounded font-mono text-sm"
              placeholder="Export data will appear here..."
            />
          </div>
        </div>
      </div>

      <div className="mt-8 bg-gray-50 rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-3">How to Use</h2>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>• Navigate to job listing pages and click the extension icon</li>
          <li>• Click "Save Job" to automatically scrape and save job details</li>
          <li>• Jobs are saved locally in your browser</li>
          <li>• Use the export feature to download your data as JSON</li>
          <li>• Future versions will support cloud sync with Supabase</li>
        </ul>
      </div>
    </div>
  )
}
