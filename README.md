# enrico.domains

A minimal landing page showcasing my domain portfolio.

## Overview

This is a simple Next.js application that displays all the domains I own in a clean, minimal black and white design with monospace font.

## Features

- **Minimal Design**: Black background with white text and monospace font
- **Responsive Layout**: Grid layout that adapts to different screen sizes
- **Domain Links**: Each domain is clickable and opens in a new tab
- **Clean Interface**: No additional metadata, just domain names

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Cloudflare Workers Static Assets

## Development

```bash
# Install dependencies
yarn install

# Run development server
yarn dev

# Build for production
yarn build
```

## Deployment

[enrico.domains](https://enrico.domains) runs on Cloudflare Workers Static Assets. The production Worker serves `enrico.domains/*` through the proxied Cloudflare DNS record.

Use Node.js 24.22 or later in the 24.x release line and Yarn 1.22.22. Authenticate the Cloudflare CLI with access to the account in `cloudflare.config.ts`.

```bash
yarn install --frozen-lockfile
yarn build:cloudflare
yarn deploy:cloudflare:staging
yarn deploy:cloudflare
```

The staging command publishes a separate Worker on `workers.dev` with `X-Robots-Tag: noindex, nofollow`. The production command rebuilds the export and publishes the `enrico-domains` Worker. Both deployments serve the export directly from Cloudflare without application servers or data bindings.

## Author

[enrico.tonia.to](https://enrico.tonia.to)

GitHub pushes to `main` trigger the production build in Cloudflare Workers Builds.
Pull requests use a separate Cloudflare Worker Preview.
