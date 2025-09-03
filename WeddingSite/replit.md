# Photo Gallery Application

## Overview

This is a full-stack photo gallery web application built with React frontend and Express backend. The app allows users to upload, view, and manage photos with features like masonry grid layout, modal viewing, and photo deletion. It uses a modern tech stack with TypeScript throughout and provides a clean, responsive user interface for photo management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built with **React 18** using **TypeScript** and follows a component-based architecture:

- **UI Framework**: React with TypeScript, bundled using Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming
- **Component Library**: Radix UI primitives with custom shadcn/ui components for consistent design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **File Upload**: React Dropzone for drag-and-drop file upload functionality
- **Layout**: Masonry grid layout for dynamic photo display with responsive design

### Backend Architecture
The server-side uses **Express.js** with TypeScript:

- **Server Framework**: Express.js with TypeScript for API endpoints
- **File Handling**: Multer middleware for multipart file upload processing
- **Storage Strategy**: Pluggable storage interface with in-memory implementation (MemStorage)
- **API Design**: RESTful endpoints for photo CRUD operations
- **Development Setup**: Vite integration for hot-reload during development
- **Static Files**: Express static middleware for serving uploaded photos

### Data Storage Solutions
The application uses a flexible storage pattern:

- **Database**: Drizzle ORM configured for PostgreSQL with Neon Database integration
- **Schema**: Type-safe database schemas using Drizzle with Zod validation
- **File Storage**: Local file system storage in `/uploads` directory for photos
- **Fallback Storage**: In-memory storage implementation for development/testing

### External Dependencies

- **Database**: Neon Database (PostgreSQL-compatible) via `@neondatabase/serverless`
- **ORM**: Drizzle ORM for type-safe database operations
- **File Upload**: Multer for handling multipart form data
- **UI Components**: Radix UI primitives for accessible component foundations
- **Styling**: Tailwind CSS for utility-first styling
- **Build Tools**: Vite for frontend bundling and development server
- **Validation**: Zod for runtime type validation and schema generation
- **State Management**: TanStack Query for API state management
- **Icons**: Lucide React for consistent iconography