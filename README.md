# helloWorldAgents

An agentic website built with 11ty, Node.js, and GitHub Pages.

## Getting Started

### Prerequisites

- Node.js v20.x
- npm v10.x

### Installation

```bash
npm install
```

### Development

```bash
npm run serve
```

This will start a local development server at `http://localhost:8080`.

### Build for Production

```bash
npm run build
```

### Deployment

```bash
npm run deploy
```

This will build the site and deploy it to GitHub Pages.

## Project Structure

```
helloWorldAgents/
├── src/                 # Source files
│   ├── _includes/       # Templates and partials
│   ├── assets/          # Static assets (CSS, images, etc.)
│   ├── index.njk        # Home page
│   ├── about/           # About page
│   └── contact/         # Contact page
├── _site/               # Generated site (build output)
├── .eleventy.js         # 11ty configuration
└── package.json         # Dependencies and scripts
```

## Features

- Static site generation with 11ty
- Responsive design
- GitHub Pages deployment
- npm-based workflow
