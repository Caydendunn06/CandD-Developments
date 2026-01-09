# C&D Developments - Production Web Application

A professional software development agency website built with Next.js 14, featuring project quote submissions, admin dashboard, and Supabase integration.

## Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL (Supabase)
- **Authentication:** Supabase Auth
- **Email:** Resend API (via Supabase Edge Functions)
- **Deployment:** Vercel-ready

## Design System

- **Colors:**
  - Black: #0B0D10 (primary background)
  - Blue: #1E6BFF (primary action)
  - White: #FFFFFF (text & contrast)
  - Gray: #F5F7FA (UI separators)

- **Typography:** Inter font family
- **UI:** Rounded buttons, subtle transitions, no gradients

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account and project
- Resend API key (optional, for email notifications)

### Environment Setup

1. Copy `.env.local.example` to `.env.local`:
```bash
cp .env.local.example .env.local
```

2. Add your environment variables:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
RESEND_API_KEY=your-resend-api-key
```

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Database Setup

The project uses Supabase with the following tables:

1. **project_applications** - Stores quote requests from potential clients
2. RLS (Row Level Security) policies are configured for secure data access

Run the migrations in `/supabase/migrations` to set up your database schema.

## Features

- **Homepage**: Modern landing page with services, process, and quote form
- **Quote Form**: Detailed project application system
- **Admin Portal**: Secure login for managing applications
- **Privacy & Terms**: Legal pages for compliance
- **Responsive Design**: Mobile-first approach
- **Email Notifications**: Automatic notifications via Supabase Edge Functions

## Deployment to Vercel

1. Connect your repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

The `vercel.json` configuration is already set up for optimal Next.js deployment.

## Project Structure

```
/src
  /app                 # Next.js App Router pages
    /api              # API routes
    /admin            # Admin portal
    layout.tsx        # Root layout
    page.tsx          # Homepage
  /components         # React components
  /lib               # Utilities and Supabase clients
/supabase
  /functions         # Supabase Edge Functions
  /migrations        # Database migrations
```

## Admin Access

To create an admin user, use the Supabase dashboard Auth section.

Then access the admin portal at `/admin`

## Notes

- Production-ready Next.js 14 application
- Supabase handles authentication, database, and serverless functions
- Email service integration configured via Resend API
- All sensitive data protected with RLS policies
- Follows Next.js best practices and modern React patterns
