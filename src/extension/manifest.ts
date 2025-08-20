import { defineManifest } from '@crxjs/vite-plugin'

export default defineManifest({
  manifest_version: 3,
  name: 'Job Tracker',
  version: '1.0.0',
  description: 'AI-powered job search companion that helps you track and organize job applications',
  action: {
    default_popup: 'src/extension/popup/index.html',
    default_title: 'Job Tracker'
  },
  background: { service_worker: 'src/extension/background.ts', type: 'module' },
  permissions: ['activeTab', 'storage', 'scripting', 'tabs'],
  host_permissions: ['*://*/*'],
  icons: {
    16: 'icons/icon16.png',
    32: 'icons/icon32.png',
    48: 'icons/icon48.png',
    128: 'icons/icon128.png'
  },
  content_scripts: [
    {
      matches: ['<all_urls>'],
      js: ['src/extension/content/index.ts'],
      run_at: 'document_idle'
    }
  ],
  options_page: 'src/extension/options/index.html'
})
