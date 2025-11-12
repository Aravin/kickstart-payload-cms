# Payload CMS + Next.js Blog

A full-stack blog application with Payload CMS backend and Next.js frontend.

## Project Structure

```
.
├── backend/          # Payload CMS backend service
└── frontend/         # Next.js frontend application
```

## Quick Start

### Prerequisites

- Node.js 18+ or 20+
- MongoDB running locally or remotely

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your MongoDB connection string:
```env
DATABASE_URI=mongodb://localhost:27017/payload-blog
PAYLOAD_SECRET=your-secret-key-here
PAYLOAD_PUBLIC_SERVER_URL=http://localhost:3001
PORT=3001
```

5. Start MongoDB (if running locally):
```bash
mongod --dbpath ~/data/db
```

6. Start the backend server:
```bash
npm run dev
```

The Payload CMS admin panel will be available at `http://localhost:3001/admin`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file:
```bash
cp .env.local.example .env.local
```

4. Update `.env.local` with your backend URL:
```env
NEXT_PUBLIC_PAYLOAD_API_URL=http://localhost:3001
```

5. Start the frontend development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Features

### Backend (Payload CMS)
- User authentication
- Blog posts collection with:
  - Title, slug, excerpt
  - Rich text content (Lexical editor)
  - Published date
  - Status (Draft/Published)
  - Author relationship
- RESTful API endpoints
- Admin panel for content management

### Frontend (Next.js)
- Server-side rendering
- Fetches and displays published blog posts
- Responsive design with Tailwind CSS
- Modern UI with dark mode support

## Development

Both services need to be running simultaneously:
- Backend: `http://localhost:3001`
- Frontend: `http://localhost:3000`

## Creating Your First Post

1. Start both backend and frontend servers
2. Visit `http://localhost:3001/admin`
3. Create your first admin user (if not already created)
4. Navigate to Posts collection
5. Create a new post with status "Published"
6. View it on the frontend at `http://localhost:3000`

## License

MIT
