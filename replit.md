# AchieveX - Holistic JEE Mentorship Platform

## Overview

AchieveX is a comprehensive mentorship platform designed specifically for JEE aspirants (Classes 11, 12, and droppers). The platform combines personalized 1:1 guidance from IIT mentors, smart analytics, and mental wellness support to provide a holistic preparation experience. The application is built as a modern full-stack web application with a React frontend, Express backend, and PostgreSQL database using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack React Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript for type safety across the entire stack
- **API Structure**: Centralized route registration with Express middleware for request/response logging
- **Error Handling**: Global error handler middleware for consistent error responses
- **Development**: Hot module replacement with Vite integration for seamless development experience

### Data Storage Solutions
- **Primary Database**: PostgreSQL for reliable ACID transactions and complex queries
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Database Provider**: Neon serverless PostgreSQL for scalable cloud hosting
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization
- **Development Storage**: In-memory storage implementation for development and testing

### Authentication and Authorization
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **User Schema**: Basic user model with username/password authentication
- **Security**: Prepared for future implementation of JWT or session-based auth

### External Dependencies

**Database Services**:
- Neon Database (PostgreSQL serverless)
- Drizzle ORM for database operations
- connect-pg-simple for session storage

**Firebase Integration**:
- Firebase Firestore for real-time data storage
- Firebase Authentication for user management
- Configured for form submissions and user data collection

**Development Tools**:
- Replit integration with cartographer plugin for development environment
- ESBuild for production bundling
- TSX for TypeScript execution in development

**UI and Styling**:
- Radix UI component primitives for accessibility
- Tailwind CSS for utility-first styling
- Lucide React for consistent iconography
- Google Fonts (Inter, DM Sans) for typography

**Form Management**:
- React Hook Form with Hookform Resolvers for form validation
- Zod for runtime type validation and schema generation

**Utilities**:
- date-fns for date manipulation
- clsx and tailwind-merge for conditional styling
- class-variance-authority for component variants