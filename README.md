# JogoAulaIgor

## Overview

This is a 3D interactive vampire-themed game built with React Three Fiber. The application features a vampire character in a 3D environment where players can interact with objects using raycasting mechanics. The game supports both click-based and continuous (hover) interaction modes with visual feedback through a customizable crosshair.

The project uses a full-stack architecture with Express.js backend and React frontend, though the current implementation focuses primarily on the client-side 3D game experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Stack**
- **React 18** component development
- **React Three Fiber** for declarative 3D scene rendering
- **Three.js** as the underlying WebGL engine
- **Vite** 

**3D Rendering Approach**
- Declarative 3D scene composition using React Three Fiber
- Component-based architecture for 3D elements (character, objects, lights, ground)
- OrbitControls for camera manipulation
- Custom raycasting system for object interaction
- Shadow mapping enabled for realistic lighting

**UI Component System**
- Radix UI primitives for accessible, unstyled components
- TailwindCSS for utility-first styling with custom design tokens
- shadcn/ui pattern for reusable UI components
- Separate 2D UI overlay (crosshair, game controls) rendered over 3D canvas

**State Management**
- Zustand with middleware for game state (ready/playing/ended phases)
- Zustand for audio state management (mute/unmute, sound effects)
- React hooks for local component state
- Subscription-based state updates using zustand's subscribeWithSelector

**Routing & Data Fetching**
- TanStack Query (React Query) configured for API communication
- Custom query client with credential-based requests
- Currently minimal backend integration (storage interface defined but unused in game)

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for REST API endpoints
- Middleware for JSON parsing and URL-encoded data
- Custom request logging middleware for API routes
- Error handling middleware with status code normalization

**Development Setup**
- Vite integration in development mode with HMR support
- Middleware mode for seamless dev/prod transitions
- Static file serving for production builds
- HTTP server creation with route registration pattern

**Storage Abstraction**
- Interface-based storage pattern (IStorage) for flexibility
- In-memory storage implementation (MemStorage) as default
- Database-ready structure using Drizzle ORM schema definitions
- User model with CRUD operations defined but not utilized in current game

### Data Storage Solutions

**Database Configuration**
- **Drizzle ORM** for type-safe database operations
- PostgreSQL dialect configured via @neondatabase/serverless
- Schema definition in shared folder for client/server access
- Migration system configured with drizzle-kit

**Schema Design**
- Users table with id (serial), username (unique text), password (text)
- Zod integration for runtime validation via drizzle-zod
- Type inference for Insert and Select operations
- Currently serving as placeholder structure (game doesn't require persistence)

**Connection Management**
- Environment-based DATABASE_URL configuration
- Serverless-compatible connection via Neon
- Prepared for session storage with connect-pg-simple (installed but not configured)

### External Dependencies

**3D Graphics & Visualization**
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Helper components and abstractions
- **@react-three/postprocessing** - Post-processing effects
- **three** - WebGL 3D library
- **vite-plugin-glsl** - GLSL shader support in Vite

**UI Component Libraries**
- **@radix-ui/** - Comprehensive set of accessible UI primitives (30+ components)
- **cmdk** - Command menu component

**Styling & Theming**
- **TailwindCSS** - Utility-first CSS framework
- **PostCSS** with autoprefixer
- **@fontsource/inter** - Self-hosted Inter font
- Custom CSS variables for theming (HSL color system)

**State Management & Data**
- **zustand** - Lightweight state management
- **@tanstack/react-query** - Server state management
- **zod** - Runtime type validation

**Database & ORM**
- **drizzle-orm** - TypeScript ORM
- **drizzle-kit** - Schema management and migrations
- **@neondatabase/serverless** - Serverless PostgreSQL client
- **connect-pg-simple** - PostgreSQL session store

**Build Tools & Development**
- **vite** - Build tool and dev server
- **typescript** - Type system
- **tsx** - TypeScript execution for Node.js
- **esbuild** - JavaScript bundler for production server
- **@replit/vite-plugin-runtime-error-modal** - Development error overlay

**Audio Assets**
- Game references audio files (hit.mp3) but files not included in repository
- HTML Audio API used for sound effects

**Additional Notes**
- Application configured for large asset support (GLTF, GLB, MP3, OGG, WAV)
- Mobile-responsive design with custom breakpoint detection hook
- Path aliases configured (@/ for client/src, @shared/ for shared)