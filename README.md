# PromptBoard

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

A personal prompt management app to store, organize, and rate your AI prompts. Built with React, TypeScript, and Supabase.

## Screenshots

![screenshot](./screenshot.png)

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS
- **Backend / Auth / DB:** Supabase
- **Routing:** React Router v6

## Features

- Create, edit, and delete prompts
- Categorize prompts: Code, Rédaction, Image, Autre
- Tag prompts by AI model: Cursor, Lovable, ChatGPT, Claude, Gemini, Autre
- Star rating system (1–5)
- Mark prompts as favorites and filter by category or favorites
- Toggle prompts between private and public
- Public gallery to browse shared prompts
- Authentication via Supabase (email/password)

## Installation

```bash
# Clone the repository
git clone https://github.com/Seiya380/PromptBoard.git
cd PromptBoard

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env and fill in your Supabase project URL and publishable key
```

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Your Supabase anon/publishable key |

## Usage

```bash
# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## License

[MIT](./LICENSE)
