# Portfolio Application

## Overview

This is a full-stack portfolio application built with React, Express, and PostgreSQL. The application showcases a developer's skills, projects, and achievements through a modern, responsive interface. It features a contact form functionality and uses TypeScript throughout the codebase for type safety.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Framework**: Shadcn/UI components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system and dark mode support
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: Express sessions with PostgreSQL store
- **Build System**: esbuild for server bundling

### Development Environment
- **Deployment Platform**: Replit with specialized plugins and dev tooling
- **Development Server**: Vite dev server with HMR
- **Database Migrations**: Drizzle Kit for schema management

## Key Components

### Frontend Components
1. **Home Page**: Complete portfolio showcasing sections for about, skills, projects, achievements, and contact
2. **UI Components**: Comprehensive Shadcn/UI component library including forms, cards, navigation, and interactive elements
3. **Responsive Design**: Mobile-first approach with breakpoint-specific layouts
4. **Theme System**: CSS custom properties for light/dark themes

### Backend Components
1. **Contact API**: RESTful endpoint for contact form submissions with database persistence
2. **Projects API**: CRUD operations for portfolio projects with featured project filtering
3. **Database Storage**: PostgreSQL-based storage replacing in-memory storage
4. **User Management**: Basic user schema and storage interface
5. **Express Middleware**: Request logging, error handling, and body parsing
6. **Vite Integration**: Development server integration for seamless full-stack development

### Database Schema
- **Users Table**: Basic user management with username/password fields
- **Contacts Table**: Stores contact form submissions with name, email, subject, message, and timestamp
- **Projects Table**: Portfolio project data with title, description, technologies array, images, URLs, and featured status
- **PostgreSQL**: Production database with connection pooling via Neon
- **Drizzle ORM**: Type-safe database interactions with automatic schema generation

## Data Flow

1. **Client Requests**: React components make API calls using fetch API and TanStack Query
2. **Form Submission**: Contact forms validated client-side and server-side with Zod, then stored in PostgreSQL
3. **API Layer**: Express routes handle business logic, data validation, and database operations
4. **Database Operations**: Drizzle ORM manages PostgreSQL interactions with type-safe queries
5. **Response Handling**: Standardized JSON responses with proper error handling
6. **Data Persistence**: All contact submissions and project data stored in PostgreSQL database

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **drizzle-orm**: TypeScript ORM with PostgreSQL dialect
- **@tanstack/react-query**: Server state management
- **@radix-ui/***: Accessible UI primitive components
- **tailwindcss**: Utility-first CSS framework
- **zod**: Runtime type validation

### Development Dependencies
- **vite**: Build tool and dev server
- **typescript**: Type checking and compilation
- **@replit/vite-plugin-***: Replit-specific development tools

## Deployment Strategy

### Development
- **Local Development**: `npm run dev` starts both client and server with hot reloading
- **Database**: Drizzle migrations with `npm run db:push`
- **Type Checking**: `npm run check` for TypeScript validation

### Production
- **Build Process**: Vite builds client assets, esbuild bundles server
- **Environment Variables**: `DATABASE_URL` required for PostgreSQL connection
- **Static Assets**: Client build output served from Express in production
- **Process Management**: Single Node.js process serving both API and static files

### Architecture Decisions

1. **Full-stack TypeScript**: Chosen for type safety across the entire application, reducing runtime errors and improving developer experience

2. **Shadcn/UI + Radix**: Selected for accessible, customizable components that maintain design consistency while reducing development time

3. **Drizzle ORM**: Preferred over heavier ORMs for its TypeScript-first approach and better performance characteristics

4. **Neon Database**: Serverless PostgreSQL chosen for ease of deployment and automatic scaling capabilities

5. **Vite + Express Integration**: Enables seamless full-stack development with fast HMR while supporting production static file serving

6. **TanStack Query**: Implemented for robust server state management, caching, and synchronization between client and server

The application is designed as a modern portfolio website with room for expansion into a full user management system or multi-tenant platform.