# AGENTS.md

## Project

OfferPilot — an AI-powered Job Search CRM & Interview Review Copilot

## Source of truth

- Product and UI requirements are defined in PROJECT_SPEC.md  
- When implementation details are unclear, follow PROJECT_SPEC.md first  
- If PROJECT_SPEC.md is ambiguous, choose the simpler MVP implementation

## Goal

Build a polished MVP web app for internship/job seekers to:

- track job applications
- manage pipeline stages
- log interviews
- generate structured AI-powered interview reviews
- view job-search insights

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- lucide-react
- Recharts

## Data approach

- Use mock data only for now
- No backend
- No database
- No auth
- No external integrations
- No real AI API integration yet

## Build priorities

1. Create the app shell and routes  
2. Implement reusable UI components  
3. Implement page layouts based on PROJECT_SPEC.md  
4. Make interactions work locally with mock data  
5. Ensure the app is polished and portfolio-ready

## MVP pages

- Dashboard
- Job Board
- Job Detail
- Interview Review
- Insights

## Data approach

- Use local mock data / local JSON / static TypeScript objects first
- No backend required in first iteration
- No auth required in first iteration
- No external integrations in first iteration

## Design requirements

- Follow PROJECT_SPEC.md for page structure, hierarchy, empty states, and interactions
- Clean SaaS style
- Light mode first
- Card-based UI
- Strong spacing and typography
- Use borders more than shadows
- Avoid flashy gradients or gimmicky effects

## Code conventions

- Use TypeScript everywhere
- Keep components modular and readable
- Prefer simple maintainable patterns over clever abstractions
- Put reusable UI in components/
- Put mock data in a dedicated data/ or lib/ folder
- Keep page sections split into manageable components

## Do not implement yet

- Email sync
- Calendar sync
- Auto scraping job posts
- Real AI API integration
- Full authentication
- Database setup unless explicitly asked

## Required commands before finishing

- npm run lint
- npm run build
- ensure no TypeScript errors

## Output style

When making changes:

- explain what was added
- explain key file changes
- mention tradeoffs briefly
- flag anything incomplete
