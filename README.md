# AI Image Metadata Generator

A standalone, newly developed portfolio sample inspired by common image metadata workflows. This is not the commercial ImageTagger AI source code.

## Features

- React upload interface for JPEG, PNG and WebP.
- Server-side OpenAI vision integration; the API key stays on the server.
- Bounded upload streaming (4 MB), format and signature checks.
- JSON response validation, keyword deduplication and JSON export.
- Unit tests for validation and normalization.

## Local setup

Use Node.js 22. Copy .env.example to .env.local and set your own OpenAI API key. API requests incur provider charges.

```sh
npm install
npm run dev
npm test
```

Open http://localhost:3000. Upload an image you have permission to share, generate metadata, review it and export JSON.

## Limitations and privacy

Images are transmitted to OpenAI. The app does not intentionally persist uploads. This is a local demonstration, not a publicly deployable service: add authentication, rate limits, spend controls and hardened image decoding before exposing the endpoint to untrusted users. Model output may be inaccurate. Unit tests are provided but the full build and live API integration have not been verified here. Review resolved dependency versions and security advisories before deployment.
