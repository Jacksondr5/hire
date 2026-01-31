# Hire

A web application for managing the hiring process with Kanban boards, candidate tracking, and onboarding workflows.

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Database**: Convex (real-time backend)
- **Authentication**: Clerk
- **Forms**: TanStack Form with Zod validation
- **Drag & Drop**: dnd-kit
- **Styling**: Tailwind CSS v4
- **Date Handling**: date-fns, react-day-picker

## Features

- Kanban boards for candidate pipeline management
- Candidate tracking with custom fields
- Organization-based multi-tenancy via Clerk
- Configurable hiring stages
- Onboarding workflow management
- Drag and drop reordering

## Environment Variables

Create a `.env.local` file with the following variables:

```bash
# Convex
CONVEX_DEPLOYMENT=dev:your-deployment
NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxx
NEXT_PUBLIC_CLERK_FRONTEND_API_URL=https://xxx.clerk.accounts.dev
```

## Scripts

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm start      # Start production server
pnpm lint       # Run ESLint
pnpm typecheck  # Run TypeScript type checking
```

## Development

1. Clone the repository
2. Copy `.env.local.example` to `.env.local` and fill in your values
3. Run `pnpm install` to install dependencies
4. Run `pnpm dev` to start the development server
5. Open http://localhost:3000 in your browser
