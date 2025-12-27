# Job Matching Website - AI Coding Guidelines

## Architecture Overview
- Single-page React application with page-based navigation managed via state in `App.tsx`
- Pages: home (default), jobs, company, community, career, account
- Data layer: Mock data in `src/data/mockData.ts`, types in `src/types.ts`
- UI: shadcn/ui components in `src/ui/`, Tailwind CSS for styling

## Key Patterns
- Use functional components with React hooks (useState, etc.)
- Import UI components from `@/ui/...` (aliased in vite.config.ts)
- Styling: Tailwind classes with gradients (e.g., `bg-gradient-to-r from-blue-600 to-cyan-600`), rounded corners, shadows
- Icons: lucide-react (e.g., `import { Briefcase } from 'lucide-react'`)
- Data flow: Props drilling for state management (no global state library)

## Development Workflow
- Start dev server: `npm run dev` (Vite, port 3000, auto-opens browser)
- Build: `npm run build` (outputs to `build/` directory)
- No tests currently implemented

## Component Structure
- Page components in `src/components/` (e.g., `JobsPage.tsx`)
- Shared UI in `src/ui/` (shadcn/ui variants)
- Data utilities in `src/data/`
- Types in `src/types.ts`

## Conventions
- File naming: PascalCase for components (e.g., `JobOpportunities.tsx`)
- Import alias: `@/` for `src/` directory
- State management: Local component state with useState
- Mock data: Use `mockJobs` array for development

## Examples
- Adding a new page: Update `currentPage` type in `App.tsx`, add case in `renderContent()`
- Styling buttons: Use Tailwind classes like `px-4 py-2 bg-blue-100 rounded-xl hover:bg-gray-200 transition-all`
- Job data: Follow `Job` interface with id, title, company, etc.