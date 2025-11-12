# Payload CMS Backend

This backend uses Payload CMS to manage blog posts and authors.

## Requirements

- Node.js 18, 20, or 22
- MongoDB running locally or remotely

## Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your MongoDB connection string and secret values.

## Development

```bash
npm run dev
```

Visit `http://localhost:3001/admin` to access the Payload admin dashboard and create blog posts.

## Production Build

```bash
npm run build
npm start
```

## Collections

- `users`: Authentication for admin users
- `posts`: Blog posts with title, slug, status, excerpt, and rich text content
