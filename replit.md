# Hello World Website

## Overview

This is a minimalist "Hello World" web application built with a modern full-stack architecture. The project serves as a simple demonstration website with a clean, centered layout featuring dark/light mode theming. It follows Material Design-inspired minimalism with extreme whitespace, strong typography hierarchy, and a responsive-first approach.

The application is structured as a monorepo with a React frontend using Vite as the build tool, an Express backend server, and PostgreSQL database support via Drizzle ORM. The UI is built with shadcn/ui components and Tailwind CSS for styling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (@tanstack/react-query) for server state management
- **UI Components**: shadcn/ui component library based on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming

**Design System**:
- Supports both light and dark modes with theme persistence in localStorage
- Custom color palette using HSL values with CSS variables for dynamic theming
- Typography using Inter font from Google Fonts
- Component variants managed through class-variance-authority (CVA)
- Responsive breakpoints follow mobile-first approach

**Key Frontend Features**:
- Theme toggle functionality with persistent storage
- Minimalist home page with gradient background
- Toast notification system
- Comprehensive UI component library (40+ components)
- 404 Not Found page with routing fallback

### Backend Architecture

**Framework**: Express.js with TypeScript
- **Module System**: ES Modules (type: "module")
- **Runtime**: Node.js with tsx for development
- **Production Build**: esbuild for fast compilation

**Server Structure**:
- Middleware for JSON parsing and URL-encoded bodies
- Request logging with timing and response capture for API routes
- Error handling middleware with status code normalization
- Vite integration in development mode with HMR support
- Static file serving in production from dist/public

**Storage Layer**:
- Abstracted storage interface (IStorage) for data operations
- In-memory storage implementation (MemStorage) as default
- Ready for database integration with existing schema

### Database Architecture

**ORM**: Drizzle ORM with PostgreSQL dialect
- **Connection**: Neon serverless PostgreSQL driver (@neondatabase/serverless)
- **Migrations**: Managed through drizzle-kit with migrations stored in ./migrations directory
- **Schema Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod

**Database Schema**:
- Users table with UUID primary keys (gen_random_uuid())
- Username and password fields with unique constraint on username
- Schema defined in shared/schema.ts for use across client and server

**Design Decision**: Database schema is defined but the application currently uses in-memory storage. This allows for easy transition to persistent storage by swapping the storage implementation without changing the interface.

### Authentication & Sessions

**Session Management**: Configured for PostgreSQL-backed sessions
- Uses connect-pg-simple for session storage
- Sessions configured but not yet implemented in routes

**Security Considerations**:
- Password storage structure in place (requires hashing implementation)
- CORS and credential handling configured in API client
- Environment variable for DATABASE_URL required for production

### Project Structure

```
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── hooks/       # Custom React hooks (theme, mobile, toast)
│   │   ├── lib/         # Utilities and query client
│   │   ├── pages/       # Page components (Home, NotFound)
│   │   └── main.tsx     # Application entry point
│   └── index.html       # HTML template
├── server/              # Backend Express application
│   ├── index.ts         # Server entry point
│   ├── routes.ts        # API route definitions
│   ├── storage.ts       # Data storage abstraction
│   └── vite.ts          # Vite dev server integration
├── shared/              # Code shared between client and server
│   └── schema.ts        # Database schema and types
└── migrations/          # Database migration files
```

**Path Aliases**:
- `@/*` → client/src/*
- `@shared/*` → shared/*
- `@assets/*` → attached_assets/*

## External Dependencies

### Core Dependencies

**Frontend**:
- `react` & `react-dom`: UI framework
- `vite`: Build tool and dev server
- `@vitejs/plugin-react`: React support for Vite
- `wouter`: Lightweight routing library
- `@tanstack/react-query`: Server state management

**Backend**:
- `express`: Web server framework
- `tsx`: TypeScript execution for development
- `esbuild`: Production build tool

**Database**:
- `drizzle-orm`: TypeScript ORM
- `drizzle-kit`: CLI for migrations
- `@neondatabase/serverless`: PostgreSQL driver
- `connect-pg-simple`: PostgreSQL session store

**UI Components** (Radix UI):
- 25+ @radix-ui/* packages for accessible component primitives
- `class-variance-authority`: Component variant management
- `tailwindcss`: Utility-first CSS framework
- `lucide-react`: Icon library

**Form Handling**:
- `react-hook-form`: Form state management
- `@hookform/resolvers`: Validation resolver
- `zod`: Schema validation

**Additional UI Libraries**:
- `cmdk`: Command palette component
- `embla-carousel-react`: Carousel component
- `react-day-picker`: Date picker
- `recharts`: Charting library
- `vaul`: Drawer component
- `date-fns`: Date utility library

### Development Tools

- `@replit/vite-plugin-*`: Replit-specific Vite plugins (cartographer, dev-banner, runtime-error-modal)
- `autoprefixer` & `postcss`: CSS processing
- `typescript`: Type checking

### Environment Variables

- `DATABASE_URL`: PostgreSQL connection string (required for database operations)
- `NODE_ENV`: Environment mode (development/production)