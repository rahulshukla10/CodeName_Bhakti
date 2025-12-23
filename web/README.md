# Bhakti Hub Web App

React web application built with Vite, TailwindCSS, and React Query.

## Features

- ⚡ Fast development with Vite
- 🎨 Beautiful UI with TailwindCSS
- 🔄 State management with Zustand + React Query
- 🌍 Multi-language support with i18next
- 🔐 JWT authentication

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

3. Run development server:
```bash
npm run dev
```

## Project Structure

```
web/
├── src/
│   ├── components/      # Reusable components
│   ├── pages/          # Page components
│   ├── stores/         # Zustand stores
│   ├── services/       # API services
│   ├── i18n/          # Internationalization
│   └── App.tsx        # Main app component
├── public/            # Static assets
└── index.html         # HTML entry point
```

## Development

- Start dev server: `npm run dev`
- Build for production: `npm run build`
- Preview production build: `npm run preview`

