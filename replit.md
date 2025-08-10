# Overview

CashBloxy is a Spanish-language web application for purchasing Robux (Roblox virtual currency) with a focus on security, speed, and competitive pricing. The application features a modern, animated landing page with a dark theme, pricing cards, feature highlights, and social media integration. Built as a full-stack web application using React for the frontend and Express.js for the backend.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system featuring dark theme and purple accent colors
- **UI Components**: Shadcn/ui component library with Radix UI primitives for accessibility
- **Animations**: Framer Motion for smooth animations and transitions throughout the interface
- **State Management**: TanStack Query (React Query) for server state management and API interactions
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript for type safety across the entire stack
- **Development**: tsx for TypeScript execution in development mode
- **Production Build**: esbuild for fast bundling and tree-shaking

## Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **Development Storage**: In-memory storage implementation for development/testing

## Authentication & Session Management
- **Session Handling**: Express sessions with PostgreSQL storage backend
- **User Schema**: Basic user model with username/password authentication
- **Validation**: Zod schemas for runtime type validation and data parsing

## Development Environment
- **Deployment Target**: Replit platform with specialized Vite plugins
- **Error Handling**: Runtime error modal overlay for development debugging
- **Hot Reload**: Vite HMR with Express middleware integration
- **Code Generation**: Cartographer plugin for Replit environment integration

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database toolkit and query builder

## UI & Styling
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Framer Motion**: Production-ready motion library for React animations
- **Lucide React**: Icon library with consistent SVG icons

## Development Tools
- **Replit Platform**: Cloud-based development environment and hosting
- **TypeScript**: Static type checking for JavaScript
- **Vite**: Frontend build tool and development server
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## Form & Data Management
- **React Hook Form**: Performant form library with minimal re-renders
- **Hookform Resolvers**: Integration between React Hook Form and validation libraries
- **TanStack Query**: Server state management and caching
- **Date-fns**: Modern JavaScript date utility library

## Fonts & Assets
- **Google Fonts**: Inter font family for consistent typography
- **Font Awesome**: Social media icons and additional iconography