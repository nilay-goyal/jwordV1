# Job Tracker Chrome Extension

A Chrome extension built with React, TypeScript, and Vite that allows you to scrape and track job listings from various job sites.

## Features

- 🔍 **Auto-scrape**: Automatically detects and scrapes job details from job listing pages
- 💾 **Local Storage**: Saves jobs locally using Chrome's storage API
- 🎯 **Manual Scraping**: Click "Save Job" button to manually scrape current page
- 📊 **Job Management**: View, export, and clear saved jobs
- 🌐 **Multi-site Support**: Generic scraper with extensible site-specific adapters
- ☁️ **Cloud Ready**: Prepared for Supabase integration for multi-device sync

## Tech Stack

- **Language**: TypeScript
- **UI**: React with Tailwind CSS
- **Build Tool**: Vite with crxjs/vite-plugin
- **Extension**: Manifest V3
- **Storage**: chrome.storage.local (with cloud sync ready)
- **Testing**: Vitest (unit), Playwright (e2e)
- **Code Quality**: ESLint + Prettier

## Project Structure

```
src/
├── extension/
│   ├── manifest.ts          # Extension manifest
│   ├── background.ts        # Service worker
│   ├── content/
│   │   ├── index.ts         # Content script entry
│   │   └── adapters/
│   │       └── generic.ts   # Generic job scraper
│   ├── popup/
│   │   ├── index.html       # Popup HTML
│   │   ├── main.tsx         # Popup entry
│   │   └── Popup.tsx        # Popup component
│   ├── options/
│   │   ├── index.html       # Options page HTML
│   │   ├── main.tsx         # Options entry
│   │   └── Options.tsx      # Options component
│   └── lib/
│       ├── schema.ts        # Data types
│       ├── messaging.ts     # Message constants
│       └── storage.ts       # Storage helpers
```

## Development

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Load extension in Chrome:**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `dist` folder

### Building

```bash
npm run build
```

The built extension will be in the `dist` folder.

### Code Quality

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Run tests
npm run test
```

## Usage

1. **Install the extension** by loading it in Chrome developer mode
2. **Navigate to job listing pages** on sites like Indeed, LinkedIn, etc.
3. **Auto-scraping**: The extension automatically detects job pages and scrapes them
4. **Manual scraping**: Click the extension icon and press "Save Job"
5. **View jobs**: Click the extension icon to see your saved jobs
6. **Manage jobs**: Go to the options page to export or clear all jobs

## Supported Sites

- **Generic scraper**: Works on most job sites using common HTML patterns
- **Extensible**: Easy to add site-specific scrapers for better accuracy

## Data Structure

Each scraped job contains:
- `url`: Job listing URL
- `title`: Job title
- `company`: Company name
- `location`: Job location
- `salary`: Salary information (if available)
- `description`: Job description excerpt
- `source`: Website hostname
- `scrapedAt`: Timestamp when scraped

## Cloud Sync (Coming Soon)

The extension is prepared for cloud synchronization using Supabase:
- User authentication
- Cross-device job sync
- Backup and restore

## Legal & Ethics

- Only scrapes publicly accessible content
- Respects robots.txt and site terms
- No bypassing of paywalls or authentication
- No collection of personal information without consent

## License

MIT

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
