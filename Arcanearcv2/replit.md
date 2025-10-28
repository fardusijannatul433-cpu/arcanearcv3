# Arcane Arc Program

## Overview

Arcane Arc is a personal transformation platform designed around seasonal self-improvement, starting with a "Winter Arc" program. The platform enables users to embark on an 8-week guided journey of personal growth through goal setting, daily reflection, weekly challenges, and community engagement. The application features a public-facing website for program information and user acquisition, an authenticated user dashboard for tracking progress and journaling, and an admin panel for content management and user oversight.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React with TypeScript as the primary frontend framework
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query for server state management and data fetching

**UI Component System:**
- Shadcn UI components built on Radix UI primitives for accessibility
- Tailwind CSS for styling with custom design tokens
- Component path aliases configured via TypeScript (`@/components`, `@/lib`, etc.)
- Design system based on "New York" style variant with custom color scheme

**Design Philosophy:**
- Reference-based design drawing from Notion (dashboards), Linear (progress visualization), Headspace/Calm (wellness aesthetics), and Duolingo (gamification)
- Typography system using Inter for UI/functional elements and Playfair Display for emotional impact (heroes, quotes)
- Progressive disclosure pattern to reveal complexity gradually
- Celebration-focused UX to make achievements feel rewarding

**State Management:**
- Local authentication state stored in localStorage (JWT token + user object)
- Server state managed through TanStack Query with query invalidation patterns
- Form state handled by React Hook Form with Zod validation

**Layout Patterns:**
- Public pages: Header/Footer layout with max-width containers
- Dashboard: Sidebar layout with SidebarProvider context
- Admin panel: Full-width with left sidebar navigation
- Responsive breakpoints following Tailwind's mobile-first approach

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript running in ESM module mode
- Custom middleware for JSON parsing, request logging, and authentication
- RESTful API design with `/api` prefix for all endpoints

**Authentication & Authorization:**
- JWT-based authentication using jsonwebtoken library
- BCrypt for password hashing
- Token-based middleware (`authenticateToken`) for protected routes
- Role-based access control with admin privilege checking (`requireAdmin`)
- Tokens stored client-side and sent via Authorization header

**API Structure:**
- Public routes: `/api/auth/login`, `/api/auth/signup`
- User routes: Dashboard data, journals, challenges, resources, profile
- Admin routes: User management, challenge creation, announcements, resources, analytics
- All routes return JSON responses with consistent error handling

**Request/Response Flow:**
- Request logging middleware tracks method, path, status, duration, and response body
- JSON body verification with rawBody preservation for webhook support
- Error responses standardized with status codes and descriptive messages

### Data Storage

**Database:**
- PostgreSQL via Neon serverless (WebSocket-based connection)
- Drizzle ORM for type-safe database operations and migrations
- Connection pooling through `@neondatabase/serverless`

**Schema Design:**
- **Users:** Authentication, role (user/admin), progress tracking (currentWeek, streak, totalJournals)
- **Weeks:** 8-week program structure with theme, description, icon, and color
- **Challenges:** Weekly/daily challenges linked to specific weeks, created by admins
- **UserChallenges:** Junction table tracking user completion status
- **Journals:** Daily reflection entries with achievement, challenge, gratitude, and mood
- **Resources:** Learning materials categorized by topic and type (video/article/pdf)
- **Announcements:** Admin posts visible to all users
- **Achievements:** Gamification system with unlock criteria
- **UserAchievements:** User achievement tracking with unlock timestamps
- **UserProgress:** Weekly goal and progress tracking

**Data Access Layer:**
- Storage abstraction layer (`server/storage.ts`) provides interface for all database operations
- Drizzle queries with type inference and relation loading
- Aggregate queries for analytics (user stats, activity metrics)

### External Dependencies

**Core Dependencies:**
- `@neondatabase/serverless`: PostgreSQL database connection via Neon
- `drizzle-orm`: TypeScript ORM with schema definition and query building
- `express`: Web server framework
- `bcryptjs`: Password hashing
- `jsonwebtoken`: JWT authentication tokens
- `@tanstack/react-query`: Server state management
- `wouter`: Client-side routing
- `react-hook-form` + `@hookform/resolvers`: Form handling with validation
- `zod`: Schema validation (used with Drizzle and form validation)

**UI Component Libraries:**
- `@radix-ui/*`: Unstyled accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- `tailwindcss`: Utility-first CSS framework
- `class-variance-authority`: Component variant styling
- `lucide-react`: Icon system

**Development Dependencies:**
- `vite`: Build tool and dev server with HMR
- `tsx`: TypeScript execution for development
- `esbuild`: Production server bundling
- `drizzle-kit`: Database migration tooling

**Fonts:**
- Google Fonts: Inter (primary UI font) and Playfair Display (accent font for emotional content)

**Asset Management:**
- Static assets stored in `attached_assets/` directory
- Vite alias configuration for `@assets` path resolution
- Generated images for hero sections and mentor portraits

**Session Management:**
- Client-side JWT storage (no server-side session store)
- Token refresh not implemented (tokens are long-lived)