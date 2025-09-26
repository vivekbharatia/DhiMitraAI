# DhiMitra.ai - Data & AI Consulting Platform

## Overview

DhiMitra.ai is a consulting platform focused on data engineering, AI solutions, and digital transformation services specifically tailored for the Indian market. The application serves as a marketing website showcasing the company's services, case studies, and expertise in helping Indian businesses leverage cutting-edge technology solutions.

The platform combines professional consulting aesthetics with distinctive Indian cultural elements, positioning itself as a bridge between global technology standards and local market understanding.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessible, customizable interface components
- **Styling**: Tailwind CSS with custom design system featuring Indian-inspired color palette and typography
- **State Management**: TanStack Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for API endpoints
- **Language**: TypeScript throughout the stack for consistency and type safety
- **Database ORM**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Session Management**: Connect-pg-simple for PostgreSQL-backed session storage
- **Development**: Hot module replacement and runtime error overlay for enhanced developer experience

### Design System
- **Theme**: Professional consulting aesthetic with Indian cultural elements
- **Color Scheme**: Deep blue primary, saffron orange accent, with cultural significance
- **Typography**: Inter for UI, Source Sans Pro for body text, Poppins for headlines
- **Components**: Comprehensive component library with hover effects, elevation states, and responsive design
- **Dark Mode**: Full dark mode support with automatic theme detection

### Data Layer
- **Database**: PostgreSQL with Drizzle ORM for schema management
- **Migrations**: Drizzle Kit for database schema migrations
- **Type Safety**: Generated TypeScript types from database schema using Drizzle Zod
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment

### Development Workflow
- **Monorepo Structure**: Shared schema and utilities between client and server
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Hot Reload**: Vite development server with Express middleware integration

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form with Zod validation
- **UI Components**: Radix UI primitives for accessibility and interaction patterns
- **Styling**: Tailwind CSS with PostCSS for utility-first styling approach
- **Icons**: Lucide React for consistent iconography

### Database & Backend Services
- **Database**: Neon Database serverless PostgreSQL
- **ORM**: Drizzle ORM with PostgreSQL adapter
- **Validation**: Zod for runtime type validation and schema generation

### Development & Build Tools
- **Build System**: Vite with React plugin and runtime error modal
- **TypeScript**: Full TypeScript support with strict configuration
- **Development**: Replit integration with cartographer plugin for enhanced development experience

### Utility Libraries
- **Date Handling**: date-fns for date manipulation and formatting
- **Class Management**: clsx and tailwind-merge for conditional className handling
- **UI Enhancements**: Embla Carousel for image carousels, cmdk for command palette functionality
- **Animations**: Class Variance Authority for component variant management

### Asset Management
- **Images**: Custom generated assets for Indian cultural elements and service illustrations
- **Fonts**: Google Fonts integration for typography (Inter, Source Sans Pro, Poppins)
- **Static Assets**: Vite asset handling with optimized bundling for production