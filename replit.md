# TaskFlow - Task Management Application

## Overview

TaskFlow is a comprehensive task management application built with a modern full-stack architecture. It enables users to organize their daily tasks with priority levels, due dates, and completion tracking. The application uses Replit Authentication for user management and provides a clean, intuitive interface for managing personal productivity.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, configured for optimal performance with HMR (Hot Module Replacement)
- **Wouter** for lightweight client-side routing instead of heavier alternatives like React Router

**UI Component Library**
- **shadcn/ui** components built on Radix UI primitives for accessible, customizable UI elements
- **Tailwind CSS** with custom theme configuration for styling, using CSS variables for theming
- **Framer Motion** for smooth animations and transitions
- Component aliases configured via TypeScript path mapping (`@/components`, `@/lib`, etc.)

**State Management**
- **TanStack Query (React Query)** for server state management, data fetching, and caching
- Custom hooks for encapsulating business logic (`useAuth`, `useTasks`)
- Form state managed via **React Hook Form** with Zod schema validation

**Design System**
- Custom color scheme with primary red (#E44332) and secondary orange (#FF9500)
- Responsive design with mobile-first approach
- Priority-based color coding for tasks (high/medium/low)

### Backend Architecture

**Server Framework**
- **Express.js** as the HTTP server framework
- **Node.js** with ES modules (type: "module" in package.json)
- Custom middleware for logging, error handling, and request processing

**API Design**
- RESTful API endpoints under `/api` namespace
- Authentication-protected routes using middleware pattern
- JSON request/response format with proper error handling
- Task CRUD operations: GET /api/tasks, POST /api/tasks, PATCH /api/tasks/:id, DELETE /api/tasks/:id

**Database Layer**
- **Drizzle ORM** for type-safe database interactions
- **PostgreSQL** as the primary database (configured via `DATABASE_URL` environment variable)
- Schema-first approach with TypeScript types generated from Drizzle schemas
- Connection pooling via `pg` (node-postgres) library

**Build & Deployment**
- Custom build script using esbuild for server bundling
- Vite for client bundling
- Production builds served as static files from Express
- Bundling of select server dependencies to reduce cold start times

### Authentication & Authorization

**Replit Auth Integration**
- **OpenID Connect (OIDC)** authentication flow via Replit's identity provider
- **Passport.js** with custom OpenID Client strategy
- Session-based authentication using express-session
- PostgreSQL session storage via `connect-pg-simple`
- Mandatory user and session tables for Replit Auth compatibility

**Session Management**
- HTTP-only, secure cookies with 1-week TTL
- Session data persisted in PostgreSQL sessions table
- Token refresh handling for long-lived sessions
- User profile stored in users table (id, email, firstName, lastName, profileImageUrl)

### Data Schema

**Users Table (Mandatory for Replit Auth)**
- Primary key: UUID (auto-generated)
- Fields: email, firstName, lastName, profileImageUrl
- Timestamps: createdAt, updatedAt

**Tasks Table**
- Primary key: UUID (auto-generated)
- Foreign key: userId (cascade delete on user removal)
- Fields: title, description, priority (high/medium/low), completed (boolean), dueDate (optional), tags (optional array)
- Timestamps: createdAt, updatedAt

**Sessions Table (Mandatory for Replit Auth)**
- Primary key: sid (session ID)
- Fields: sess (JSON session data), expire (timestamp)
- Indexed on expire for efficient cleanup

## External Dependencies

### Third-Party Services

**Replit Authentication**
- Identity provider URL: `process.env.ISSUER_URL` (defaults to https://replit.com/oidc)
- Client ID: `process.env.REPL_ID`
- Session secret: `process.env.SESSION_SECRET`

**Database**
- PostgreSQL database via `DATABASE_URL` environment variable
- Connection string must be set or application throws on startup
- Migrations stored in `/migrations` directory

### Development Tools

**Replit-Specific Plugins**
- `@replit/vite-plugin-runtime-error-modal` for development error overlay
- `@replit/vite-plugin-cartographer` for code navigation
- `@replit/vite-plugin-dev-banner` for development environment indicator
- Custom `vite-plugin-meta-images` for OpenGraph image URL injection

### Key NPM Packages

**UI & Styling**
- @radix-ui/* (comprehensive component primitives)
- tailwindcss, autoprefixer
- class-variance-authority, clsx for conditional styling
- lucide-react for icons

**Data & Validation**
- zod for schema validation
- drizzle-zod for database schema to Zod schema conversion
- @hookform/resolvers for form validation integration

**Utilities**
- nanoid for generating unique IDs
- date-fns for date manipulation
- memoizee for function memoization