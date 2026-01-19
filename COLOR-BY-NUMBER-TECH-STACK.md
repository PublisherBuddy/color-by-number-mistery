# Technology Stack Specification
# Color-by-Number Image Generator

**Document Version:** 1.0  
**Last Updated:** January 2025  
**Based on:** PRD v2.0

---

## Table of Contents

1. [Overview & Architecture](#1-overview--architecture)
2. [Frontend Stack (MVP)](#2-frontend-stack-mvp)
3. [Backend Stack (Version 2.0)](#3-backend-stack-version-20)
4. [Development Tools & Workflow](#4-development-tools--workflow)
5. [Performance Optimization](#5-performance-optimization)
6. [Mobile & Responsive Strategy](#6-mobile--responsive-strategy)
7. [Micro-Interactions & Animations](#7-micro-interactions--animations)
8. [Image Processing Pipeline](#8-image-processing-pipeline)
9. [Export & File Generation](#9-export--file-generation)
10. [Testing Strategy](#10-testing-strategy)
11. [Deployment & Infrastructure](#11-deployment--infrastructure)
12. [Package Dependencies](#12-package-dependencies)
13. [Browser Support Matrix](#13-browser-support-matrix)

---

## 1. Overview & Architecture

### 1.1 Architecture Philosophy

The application follows a **progressive enhancement** approach:

- **MVP (v1.0)**: Fully client-side SPA with zero backend dependencies
- **Version 2.0**: Hybrid architecture with optional cloud features

### 1.2 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                            │
├─────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐  │
│  │   React 19  │  │ Zustand     │  │  Framer     │  │  Canvas    │  │
│  │   + Vite    │  │ (State)     │  │  Motion     │  │  API       │  │
│  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘  │
│                                                                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐  │
│  │  TailwindCSS│  │ Web Workers │  │  IndexedDB  │  │ Service    │  │
│  │  + Shadcn   │  │ (Processing)│  │  (Cache)    │  │ Worker     │  │
│  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                │
                    (Version 2.0 Only)
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         SERVER (Cloud)                              │
├─────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌────────────┐  │
│  │   Hono.js   │  │  Postgres   │  │ Cloudflare  │  │   Auth.js  │  │
│  │   (API)     │  │  (Neon)     │  │  R2 (S3)    │  │   (Auth)   │  │
│  └─────────────┘  └─────────────┘  └─────────────┘  └────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 2. Frontend Stack (MVP)

### 2.1 Core Framework

| Technology | Version | Purpose | Why This Choice |
|------------|---------|---------|-----------------|
| **React** | 19.x | UI Framework | Latest with concurrent features, automatic batching, transitions API |
| **TypeScript** | 5.4+ | Type Safety | Strict typing, better DX, catch errors early |
| **Vite** | 5.x | Build Tool | Lightning fast HMR, native ESM, optimized builds |

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "vite": "^5.4.0",
    "@vitejs/plugin-react-swc": "^3.7.0"
  }
}
```

**Why React 19:**
- `useTransition` for non-blocking UI during heavy processing
- `useDeferredValue` for smooth slider interactions
- Automatic batching reduces re-renders
- Server Components ready (for v2)

### 2.2 State Management

| Technology | Purpose | Why This Choice |
|------------|---------|-----------------|
| **Zustand** | Global State | Minimal boilerplate, TypeScript-first, 1.1kb gzipped |
| **Jotai** | Atomic State (alternative) | Fine-grained reactivity for complex forms |
| **TanStack Query** | Server State (v2) | Caching, background sync, optimistic updates |

```typescript
// Example Zustand store structure
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist } from 'zustand/middleware';

interface AppState {
  images: ImageFile[];
  config: ProcessingConfig;
  result: ProcessingResult | null;
  ui: UIState;
  actions: {
    setConfig: (config: Partial<ProcessingConfig>) => void;
    processImage: () => Promise<void>;
    // ...
  };
}

export const useAppStore = create<AppState>()(
  persist(
    immer((set, get) => ({
      // ... state and actions
    })),
    { name: 'color-by-number-storage' }
  )
);
```

### 2.3 Styling & UI Components

| Technology | Version | Purpose | Why This Choice |
|------------|---------|---------|-----------------|
| **Tailwind CSS** | 3.4+ | Utility Styling | JIT compilation, tiny bundles, design system |
| **shadcn/ui** | Latest | Component Library | Unstyled primitives, full customization, accessible |
| **Radix UI** | Latest | Primitives | Accessible, unstyled, composable |
| **tailwind-merge** | Latest | Class Merging | Conflict resolution for dynamic classes |
| **clsx** | Latest | Conditional Classes | Clean className composition |

```bash
# Installation
npx shadcn@latest init
npx shadcn@latest add button slider dropdown-menu tabs dialog tooltip
```

**Component Library Setup:**
```typescript
// components/ui/button.tsx - shadcn pattern
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        success: "bg-green-500 text-white hover:bg-green-600 shadow-lg shadow-green-500/25",
        outline: "border border-input bg-background hover:bg-accent",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-xl px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
```

### 2.4 Animation & Micro-Interactions

| Technology | Version | Purpose | Why This Choice |
|------------|---------|---------|-----------------|
| **Framer Motion** | 11.x | Animations | Declarative, gesture support, layout animations |
| **@formkit/auto-animate** | Latest | Auto Animations | Zero-config list animations |
| **usehooks-ts** | Latest | Utility Hooks | Debounce, throttle, media queries |

```typescript
// Animation variants for consistent micro-interactions
export const microInteractions = {
  tap: { scale: 0.98 },
  hover: { scale: 1.02 },
  
  fadeIn: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
    transition: { duration: 0.2, ease: "easeOut" }
  },
  
  slideIn: {
    initial: { x: -20, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    transition: { type: "spring", stiffness: 300, damping: 30 }
  },
  
  scaleIn: {
    initial: { scale: 0.95, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { type: "spring", stiffness: 400, damping: 25 }
  },
  
  processing: {
    animate: { 
      rotate: 360,
      transition: { duration: 1, repeat: Infinity, ease: "linear" }
    }
  }
};
```

### 2.5 Icons & Assets

| Technology | Purpose | Why This Choice |
|------------|---------|-----------------|
| **Lucide React** | Icons | Tree-shakeable, consistent, 1000+ icons |
| **@tabler/icons-react** | Additional Icons | Alternative style, more options |
| **SVGR** | SVG Handling | Import SVGs as React components |

```typescript
import { Upload, Download, Trash2, Settings, Palette, Grid3X3 } from 'lucide-react';
```

### 2.6 Forms & Validation

| Technology | Purpose | Why This Choice |
|------------|---------|-----------------|
| **React Hook Form** | Form Management | Performance, minimal re-renders |
| **Zod** | Schema Validation | TypeScript-first, composable |
| **@hookform/resolvers** | Integration | Connect Zod with RHF |

```typescript
import { z } from 'zod';

export const configSchema = z.object({
  bookSize: z.object({
    width: z.number().min(1).max(24),
    height: z.number().min(1).max(24),
    unit: z.enum(['inches', 'cm', 'mm']),
  }),
  gridPreset: z.enum(['detailed', 'medium', 'simple', 'custom']),
  colorCount: z.enum([12, 24, 36, 48]),
  cellShape: z.enum(['square', 'circle', 'triangle', 'hexagon', 'diamond']),
  stroke: z.object({
    width: z.number().min(0.01).max(0.3),
    color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  }),
});

export type Config = z.infer<typeof configSchema>;
```

---

## 3. Backend Stack (Version 2.0)

### 3.1 API Framework

| Technology | Version | Purpose | Why This Choice |
|------------|---------|---------|-----------------|
| **Hono** | 4.x | API Framework | Ultra-fast, edge-ready, tiny (14kb), TypeScript-first |
| **Zod** | Validation | Shared schemas with frontend |

**Why Hono over Express/Fastify:**
- 3x faster than Express
- Native edge runtime support (Cloudflare Workers, Vercel Edge)
- Built-in TypeScript, middleware, OpenAPI generation
- Same code runs on Node.js, Deno, Bun, edge

```typescript
// server/index.ts
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { zValidator } from '@hono/zod-validator';

const app = new Hono();

app.use('*', cors());
app.use('*', logger());

app.post('/api/projects', 
  zValidator('json', createProjectSchema),
  async (c) => {
    const data = c.req.valid('json');
    // ... create project
    return c.json({ project }, 201);
  }
);

export default app;
```

### 3.2 Database

| Technology | Purpose | Why This Choice |
|------------|---------|-----------------|
| **PostgreSQL** | Primary Database | Robust, JSONB support, scalable |
| **Neon** | Serverless Postgres | Auto-scaling, branching, generous free tier |
| **Drizzle ORM** | Database Access | TypeScript-first, lightweight, fast |

**Why Drizzle over Prisma:**
- 10x smaller bundle size
- No binary dependencies
- SQL-like syntax (less abstraction)
- Better edge runtime support

```typescript
// db/schema.ts
import { pgTable, uuid, varchar, jsonb, timestamp, boolean } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }),
  displayName: varchar('display_name', { length: 100 }),
  createdAt: timestamp('created_at').defaultNow(),
});

export const projects = pgTable('projects', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  settings: jsonb('settings').notNull(),
  originalImageKey: varchar('original_image_key', { length: 500 }).notNull(),
  outputImageKey: varchar('output_image_key', { length: 500 }),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});
```

### 3.3 Authentication

| Technology | Purpose | Why This Choice |
|------------|---------|-----------------|
| **Auth.js (NextAuth v5)** | Authentication | OAuth providers, JWT, sessions |
| **Arctic** | OAuth Library | Lightweight alternative, any framework |
| **jose** | JWT Handling | Edge-compatible, fast |

```typescript
// auth/config.ts
import { Auth } from '@auth/core';
import Google from '@auth/core/providers/google';
import Credentials from '@auth/core/providers/credentials';

export const authConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Credentials({
      credentials: {
        email: { type: 'email' },
        password: { type: 'password' },
      },
      authorize: async (credentials) => {
        // ... validate credentials
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user }) => { /* ... */ },
    session: async ({ session, token }) => { /* ... */ },
  },
};
```

### 3.4 Object Storage

| Technology | Purpose | Why This Choice |
|------------|---------|-----------------|
| **Cloudflare R2** | Image Storage | S3-compatible, no egress fees, fast |
| **AWS S3** | Alternative | Industry standard, more regions |
| **@aws-sdk/client-s3** | SDK | Official, modular imports |

```typescript
// storage/r2.ts
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const r2 = new S3Client({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

export async function getPresignedUploadUrl(key: string): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: process.env.R2_BUCKET,
    Key: key,
  });
  return getSignedUrl(r2, command, { expiresIn: 3600 });
}
```

### 3.5 Background Jobs (Batch Processing)

| Technology | Purpose | Why This Choice |
|------------|---------|-----------------|
| **Trigger.dev** | Background Jobs | Serverless, TypeScript, great DX |
| **BullMQ** | Alternative (Self-hosted) | Redis-based, reliable |

```typescript
// jobs/processBatch.ts
import { task } from '@trigger.dev/sdk/v3';

export const processBatchTask = task({
  id: 'process-batch',
  run: async (payload: { projectIds: string[] }) => {
    for (const projectId of payload.projectIds) {
      // Process each image
      await processProject(projectId);
    }
  },
});
```

---

## 4. Development Tools & Workflow

### 4.1 Development Environment

| Tool | Purpose |
|------|---------|
| **pnpm** | Package Manager (fast, disk efficient) |
| **Turborepo** | Monorepo (if needed for v2) |
| **ESLint** | Linting (flat config, v9) |
| **Prettier** | Formatting |
| **Husky** | Git Hooks |
| **lint-staged** | Pre-commit Checks |

```json
// package.json scripts
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --fix",
    "format": "prettier --write .",
    "test": "vitest",
    "test:e2e": "playwright test",
    "typecheck": "tsc --noEmit"
  }
}
```

### 4.2 Code Quality

```javascript
// eslint.config.js (flat config)
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  {
    plugins: { react, 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  }
);
```

### 4.3 VS Code Configuration

```json
// .vscode/settings.json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "typescript.preferences.importModuleSpecifier": "relative",
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

---

## 5. Performance Optimization

### 5.1 Bundle Optimization

| Strategy | Implementation |
|----------|----------------|
| **Code Splitting** | Route-based + component lazy loading |
| **Tree Shaking** | ES modules, sideEffects: false |
| **Compression** | Brotli (via Vite plugin) |
| **Minification** | Terser (production) |

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { compression } from 'vite-plugin-compression2';

export default defineConfig({
  plugins: [
    react(),
    compression({ algorithm: 'brotliCompress' }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-ui': ['framer-motion', '@radix-ui/react-dialog'],
          'image-processing': ['./src/lib/imageProcessor'],
        },
      },
    },
  },
});
```

### 5.2 Runtime Performance

| Strategy | Implementation |
|----------|----------------|
| **Web Workers** | Offload image processing |
| **OffscreenCanvas** | Background rendering |
| **Virtual Lists** | For large palettes/grids |
| **Memoization** | React.memo, useMemo, useCallback |
| **Deferred Values** | useDeferredValue for sliders |

```typescript
// hooks/useDeferredConfig.ts
import { useDeferredValue, useTransition } from 'react';

export function useDeferredConfig(config: Config) {
  const [isPending, startTransition] = useTransition();
  const deferredConfig = useDeferredValue(config);
  
  const updateConfig = (updates: Partial<Config>) => {
    startTransition(() => {
      // This update won't block the UI
      setConfig(updates);
    });
  };
  
  return { deferredConfig, isPending, updateConfig };
}
```

### 5.3 Image Loading Optimization

```typescript
// components/ImagePreview.tsx
import { useState } from 'react';

export function ImagePreview({ src, alt }: Props) {
  const [isLoaded, setIsLoaded] = useState(false);
  
  return (
    <div className="relative overflow-hidden rounded-lg">
      {/* Low-quality placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200" />
      )}
      
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={cn(
          "transition-opacity duration-300",
          isLoaded ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
}
```

### 5.4 Caching Strategy

| Layer | Technology | TTL |
|-------|------------|-----|
| **Browser** | Service Worker + Cache API | 7 days (assets) |
| **State** | IndexedDB (via idb-keyval) | Persistent |
| **API** | TanStack Query | 5 min (stale-while-revalidate) |

```typescript
// service-worker.ts (Workbox)
import { precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst, StaleWhileRevalidate } from 'workbox-strategies';

precacheAndRoute(self.__WB_MANIFEST);

// Cache images
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: 'images',
    plugins: [
      new ExpirationPlugin({ maxEntries: 50, maxAgeSeconds: 7 * 24 * 60 * 60 }),
    ],
  })
);
```

---

## 6. Mobile & Responsive Strategy

### 6.1 Responsive Framework

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      'xs': '375px',   // Small phones
      'sm': '640px',   // Large phones
      'md': '768px',   // Tablets
      'lg': '1024px',  // Laptops
      'xl': '1280px',  // Desktops
      '2xl': '1536px', // Large screens
    },
    extend: {
      // Mobile-first spacing
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      },
    },
  },
} satisfies Config;
```

### 6.2 Touch Interactions

```typescript
// hooks/useGestures.ts
import { useGesture } from '@use-gesture/react';
import { useSpring, animated } from '@react-spring/web';

export function ZoomableCanvas({ children }: Props) {
  const [style, api] = useSpring(() => ({
    scale: 1,
    x: 0,
    y: 0,
  }));

  const bind = useGesture({
    onPinch: ({ offset: [scale] }) => {
      api.start({ scale: Math.max(0.5, Math.min(scale, 4)) });
    },
    onDrag: ({ offset: [x, y] }) => {
      api.start({ x, y });
    },
  });

  return (
    <animated.div {...bind()} style={style}>
      {children}
    </animated.div>
  );
}
```

### 6.3 Mobile-Specific Components

```typescript
// components/MobileDrawer.tsx
import { Drawer } from 'vaul';

export function MobileControls({ children }: Props) {
  return (
    <Drawer.Root>
      <Drawer.Trigger asChild>
        <button className="fixed bottom-4 right-4 lg:hidden ...">
          <Settings className="h-6 w-6" />
        </button>
      </Drawer.Trigger>
      
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40" />
        <Drawer.Content className="fixed bottom-0 left-0 right-0 rounded-t-3xl bg-white p-6">
          <Drawer.Handle className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-300" />
          {children}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
```

### 6.4 Responsive Layout Hook

```typescript
// hooks/useResponsiveLayout.ts
import { useMediaQuery } from 'usehooks-ts';

export function useResponsiveLayout() {
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  
  return {
    isMobile,
    isTablet,
    isDesktop,
    layout: isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop',
  };
}
```

---

## 7. Micro-Interactions & Animations

### 7.1 Animation System

```typescript
// lib/animations.ts
import { Variants } from 'framer-motion';

// Consistent easing functions
export const easings = {
  smooth: [0.4, 0, 0.2, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
  snappy: [0.25, 0.1, 0.25, 1],
} as const;

// Button interactions
export const buttonVariants: Variants = {
  idle: { scale: 1 },
  hover: { scale: 1.02, transition: { duration: 0.2 } },
  tap: { scale: 0.98, transition: { duration: 0.1 } },
  disabled: { opacity: 0.5, scale: 1 },
};

// Card/panel animations
export const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  },
  exit: { opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.2 } },
};

// Stagger children
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 }
  },
};

// Processing spinner
export const spinnerVariants: Variants = {
  animate: {
    rotate: 360,
    transition: { duration: 1, repeat: Infinity, ease: 'linear' },
  },
};

// Progress bar
export const progressVariants: Variants = {
  initial: { width: 0 },
  animate: (progress: number) => ({
    width: `${progress}%`,
    transition: { type: 'spring', stiffness: 100, damping: 20 },
  }),
};

// Tooltip
export const tooltipVariants: Variants = {
  hidden: { opacity: 0, y: 5, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: 'spring', stiffness: 500, damping: 30 }
  },
};
```

### 7.2 Interactive Components

```typescript
// components/AnimatedButton.tsx
import { motion } from 'framer-motion';
import { buttonVariants } from '@/lib/animations';

export function AnimatedButton({ children, onClick, disabled, ...props }: Props) {
  return (
    <motion.button
      variants={buttonVariants}
      initial="idle"
      whileHover={disabled ? 'disabled' : 'hover'}
      whileTap={disabled ? 'disabled' : 'tap'}
      animate={disabled ? 'disabled' : 'idle'}
      onClick={onClick}
      disabled={disabled}
      className="relative overflow-hidden rounded-lg bg-green-500 px-6 py-3 text-white shadow-lg shadow-green-500/25"
      {...props}
    >
      {/* Ripple effect */}
      <motion.span
        className="absolute inset-0 bg-white/20"
        initial={{ scale: 0, opacity: 1 }}
        whileTap={{ scale: 2.5, opacity: 0 }}
        transition={{ duration: 0.5 }}
      />
      <span className="relative">{children}</span>
    </motion.button>
  );
}
```

### 7.3 Color Swatch Animation

```typescript
// components/ColorSwatch.tsx
import { motion } from 'framer-motion';

export function ColorSwatch({ color, number, isSelected, onClick }: Props) {
  return (
    <motion.button
      onClick={onClick}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center rounded-lg border-2 transition-colors",
        isSelected ? "border-primary ring-2 ring-primary/20" : "border-transparent"
      )}
      style={{ backgroundColor: color }}
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      <span className={cn(
        "text-xs font-bold",
        isLightColor(color) ? "text-gray-800" : "text-white"
      )}>
        {number}
      </span>
      
      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          layoutId="selectedIndicator"
          className="absolute -bottom-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-primary"
        />
      )}
    </motion.button>
  );
}
```

### 7.4 Slider with Haptic Feedback

```typescript
// components/HapticSlider.tsx
import * as Slider from '@radix-ui/react-slider';
import { motion } from 'framer-motion';

export function HapticSlider({ value, onChange, min, max, step }: Props) {
  const handleChange = (newValue: number[]) => {
    // Haptic feedback on value change
    if ('vibrate' in navigator && newValue[0] !== value) {
      navigator.vibrate(5);
    }
    onChange(newValue[0]);
  };

  return (
    <Slider.Root
      value={[value]}
      onValueChange={handleChange}
      min={min}
      max={max}
      step={step}
      className="relative flex h-5 w-full touch-none items-center"
    >
      <Slider.Track className="relative h-1.5 w-full grow rounded-full bg-gray-200">
        <Slider.Range className="absolute h-full rounded-full bg-primary" />
      </Slider.Track>
      
      <Slider.Thumb asChild>
        <motion.div
          className="block h-5 w-5 rounded-full bg-white shadow-lg ring-2 ring-primary focus:outline-none"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          whileFocus={{ boxShadow: '0 0 0 4px rgba(99, 102, 241, 0.3)' }}
        />
      </Slider.Thumb>
    </Slider.Root>
  );
}
```

### 7.5 Loading States

```typescript
// components/ProcessingOverlay.tsx
import { motion, AnimatePresence } from 'framer-motion';

export function ProcessingOverlay({ isProcessing, progress }: Props) {
  return (
    <AnimatePresence>
      {isProcessing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm"
        >
          {/* Animated spinner */}
          <motion.div
            className="h-12 w-12 rounded-full border-4 border-gray-200 border-t-primary"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          
          {/* Progress bar */}
          <div className="mt-4 h-2 w-48 overflow-hidden rounded-full bg-gray-200">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 100 }}
            />
          </div>
          
          {/* Percentage text */}
          <motion.span
            key={Math.floor(progress / 10)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-sm font-medium text-gray-600"
          >
            {Math.round(progress)}%
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

### 7.6 Toast Notifications

```typescript
// Use sonner for beautiful toasts
import { toast, Toaster } from 'sonner';

// Usage
toast.success('Image processed successfully!', {
  description: 'Your color-by-number is ready to download.',
  action: {
    label: 'Download',
    onClick: () => handleDownload(),
  },
});

toast.error('Processing failed', {
  description: 'The image could not be processed. Please try again.',
});

// In App.tsx
<Toaster 
  position="bottom-right"
  toastOptions={{
    style: {
      background: 'white',
      border: '1px solid #e5e7eb',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    },
  }}
/>
```

---

## 8. Image Processing Pipeline

### 8.1 Web Worker Setup

```typescript
// workers/imageProcessor.worker.ts
import { quantizeColors, generateGrid, assignCellColors } from './algorithms';

export type WorkerMessage = 
  | { type: 'process'; payload: ProcessPayload }
  | { type: 'cancel' };

export type WorkerResponse =
  | { type: 'progress'; progress: number }
  | { type: 'complete'; result: ProcessingResult }
  | { type: 'error'; error: string };

self.onmessage = async (e: MessageEvent<WorkerMessage>) => {
  const { type } = e.data;
  
  if (type === 'process') {
    try {
      const { imageData, config } = e.data.payload;
      
      // Step 1: Quantize colors (40%)
      self.postMessage({ type: 'progress', progress: 10 });
      const palette = quantizeColors(imageData, config.colorCount);
      self.postMessage({ type: 'progress', progress: 40 });
      
      // Step 2: Generate grid (20%)
      const grid = generateGrid(imageData, config.gridColumns, config.gridRows);
      self.postMessage({ type: 'progress', progress: 60 });
      
      // Step 3: Assign colors (40%)
      const result = assignCellColors(grid, palette, imageData);
      self.postMessage({ type: 'progress', progress: 100 });
      
      self.postMessage({ type: 'complete', result });
    } catch (error) {
      self.postMessage({ type: 'error', error: String(error) });
    }
  }
};
```

### 8.2 Processing Hook

```typescript
// hooks/useImageProcessor.ts
import { useCallback, useRef, useState } from 'react';

export function useImageProcessor() {
  const workerRef = useRef<Worker | null>(null);
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const process = useCallback(async (
    imageData: ImageData,
    config: ProcessingConfig
  ): Promise<ProcessingResult> => {
    return new Promise((resolve, reject) => {
      // Create worker if not exists
      if (!workerRef.current) {
        workerRef.current = new Worker(
          new URL('../workers/imageProcessor.worker.ts', import.meta.url),
          { type: 'module' }
        );
      }
      
      const worker = workerRef.current;
      setIsProcessing(true);
      setProgress(0);
      
      worker.onmessage = (e: MessageEvent<WorkerResponse>) => {
        switch (e.data.type) {
          case 'progress':
            setProgress(e.data.progress);
            break;
          case 'complete':
            setIsProcessing(false);
            resolve(e.data.result);
            break;
          case 'error':
            setIsProcessing(false);
            reject(new Error(e.data.error));
            break;
        }
      };
      
      worker.postMessage({ type: 'process', payload: { imageData, config } });
    });
  }, []);
  
  const cancel = useCallback(() => {
    workerRef.current?.postMessage({ type: 'cancel' });
    setIsProcessing(false);
  }, []);
  
  return { process, cancel, progress, isProcessing };
}
```

### 8.3 Color Quantization (Median Cut)

```typescript
// lib/algorithms/medianCut.ts
interface ColorBucket {
  colors: Uint8ClampedArray[];
  min: [number, number, number];
  max: [number, number, number];
}

export function medianCut(imageData: ImageData, numColors: number): RGB[] {
  const pixels = extractPixels(imageData);
  let buckets: ColorBucket[] = [createBucket(pixels)];
  
  while (buckets.length < numColors) {
    // Find bucket with largest color range
    const bucketIndex = findLargestBucket(buckets);
    const bucket = buckets[bucketIndex];
    
    // Find channel with largest range
    const channel = findLargestChannel(bucket);
    
    // Sort by that channel and split at median
    const sorted = [...bucket.colors].sort((a, b) => a[channel] - b[channel]);
    const median = Math.floor(sorted.length / 2);
    
    // Create two new buckets
    const left = createBucket(sorted.slice(0, median));
    const right = createBucket(sorted.slice(median));
    
    // Replace original bucket with two new ones
    buckets.splice(bucketIndex, 1, left, right);
  }
  
  // Calculate average color of each bucket
  return buckets.map(bucket => averageColor(bucket.colors));
}
```

---

## 9. Export & File Generation

### 9.1 Export Manager

```typescript
// lib/export/ExportManager.ts
import { jsPDF } from 'jspdf';
import { renderToSVG } from './svgRenderer';
import { renderToCanvas } from './canvasRenderer';

export type ExportFormat = 'png' | 'png-transparent' | 'jpeg' | 'pdf' | 'svg' | 'eps';

export interface ExportOptions {
  format: ExportFormat;
  dpi: number;
  quality?: number; // For JPEG (0-1)
  includeGrid: boolean;
  includeLegend: boolean;
  bookSize: { width: number; height: number; unit: 'inches' | 'cm' };
}

export class ExportManager {
  async export(
    result: ProcessingResult,
    options: ExportOptions
  ): Promise<Blob> {
    switch (options.format) {
      case 'png':
        return this.exportPNG(result, options, false);
      case 'png-transparent':
        return this.exportPNG(result, options, true);
      case 'jpeg':
        return this.exportJPEG(result, options);
      case 'pdf':
        return this.exportPDF(result, options);
      case 'svg':
        return this.exportSVG(result, options);
      case 'eps':
        return this.exportEPS(result, options);
      default:
        throw new Error(`Unsupported format: ${options.format}`);
    }
  }
  
  private async exportPNG(
    result: ProcessingResult,
    options: ExportOptions,
    transparent: boolean
  ): Promise<Blob> {
    const canvas = renderToCanvas(result, options, transparent);
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob!), 'image/png');
    });
  }
  
  private async exportJPEG(
    result: ProcessingResult,
    options: ExportOptions
  ): Promise<Blob> {
    const canvas = renderToCanvas(result, options, false);
    return new Promise((resolve) => {
      canvas.toBlob(
        (blob) => resolve(blob!),
        'image/jpeg',
        options.quality ?? 0.9
      );
    });
  }
  
  private async exportSVG(
    result: ProcessingResult,
    options: ExportOptions
  ): Promise<Blob> {
    const svgString = renderToSVG(result, options);
    return new Blob([svgString], { type: 'image/svg+xml' });
  }
  
  private async exportPDF(
    result: ProcessingResult,
    options: ExportOptions
  ): Promise<Blob> {
    const { width, height } = options.bookSize;
    const pdf = new jsPDF({
      orientation: width > height ? 'landscape' : 'portrait',
      unit: 'in',
      format: [width, height],
    });
    
    // Add grid page
    const canvas = renderToCanvas(result, options, false);
    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', 0, 0, width, height);
    
    // Add legend page
    if (options.includeLegend) {
      pdf.addPage();
      this.renderLegendToPDF(pdf, result.palette, options);
    }
    
    return pdf.output('blob');
  }
  
  private async exportEPS(
    result: ProcessingResult,
    options: ExportOptions
  ): Promise<Blob> {
    // EPS is complex - generate PostScript directly
    const epsString = this.generateEPS(result, options);
    return new Blob([epsString], { type: 'application/postscript' });
  }
  
  private generateEPS(result: ProcessingResult, options: ExportOptions): string {
    const { width, height } = options.bookSize;
    const pointsWidth = width * 72; // 72 points per inch
    const pointsHeight = height * 72;
    
    let eps = `%!PS-Adobe-3.0 EPSF-3.0
%%BoundingBox: 0 0 ${Math.round(pointsWidth)} ${Math.round(pointsHeight)}
%%Title: Color-by-Number Export
%%Creator: Color-by-Number Generator
%%CreationDate: ${new Date().toISOString()}
%%EndComments

`;
    
    // Add PostScript code for shapes and text
    // ... (detailed EPS generation)
    
    eps += `%%EOF`;
    return eps;
  }
}
```

### 9.2 SVG Renderer

```typescript
// lib/export/svgRenderer.ts
export function renderToSVG(
  result: ProcessingResult,
  options: ExportOptions
): string {
  const { width, height } = options.bookSize;
  const { grid, palette, config } = result;
  
  const svgWidth = width * options.dpi;
  const svgHeight = height * options.dpi;
  const cellWidth = svgWidth / config.gridColumns;
  const cellHeight = svgHeight / config.gridRows;
  
  let svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" 
     width="${svgWidth}" 
     height="${svgHeight}" 
     viewBox="0 0 ${svgWidth} ${svgHeight}">
  <style>
    .cell-text { 
      font-family: ${config.font.family}, sans-serif; 
      font-size: ${Math.min(cellWidth, cellHeight) * 0.5}px;
      fill: ${config.font.color};
      text-anchor: middle;
      dominant-baseline: central;
    }
  </style>
`;

  // Render cells
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      const colorIndex = grid[row][col];
      const color = palette[colorIndex];
      const x = col * cellWidth;
      const y = row * cellHeight;
      
      svg += renderCellSVG(
        config.cellShape,
        x, y,
        cellWidth, cellHeight,
        color,
        colorIndex + 1,
        config.stroke
      );
    }
  }
  
  svg += `</svg>`;
  return svg;
}

function renderCellSVG(
  shape: CellShape,
  x: number, y: number,
  width: number, height: number,
  color: RGB,
  number: number,
  stroke: StrokeConfig
): string {
  const centerX = x + width / 2;
  const centerY = y + height / 2;
  const hex = rgbToHex(color);
  
  let shapeSvg = '';
  
  switch (shape) {
    case 'square':
      shapeSvg = `<rect x="${x}" y="${y}" width="${width}" height="${height}" 
                        fill="${hex}" stroke="${stroke.color}" stroke-width="${stroke.width}"/>`;
      break;
    case 'circle':
      const radius = Math.min(width, height) / 2;
      shapeSvg = `<circle cx="${centerX}" cy="${centerY}" r="${radius}" 
                          fill="${hex}" stroke="${stroke.color}" stroke-width="${stroke.width}"/>`;
      break;
    case 'hexagon':
      const points = getHexagonPoints(centerX, centerY, Math.min(width, height) / 2);
      shapeSvg = `<polygon points="${points}" 
                           fill="${hex}" stroke="${stroke.color}" stroke-width="${stroke.width}"/>`;
      break;
    // ... other shapes
  }
  
  // Add number text
  shapeSvg += `<text x="${centerX}" y="${centerY}" class="cell-text">${number}</text>`;
  
  return shapeSvg;
}
```

---

## 10. Testing Strategy

### 10.1 Unit Testing

| Technology | Purpose |
|------------|---------|
| **Vitest** | Test Runner (Vite-native, fast) |
| **Testing Library** | Component Testing |
| **MSW** | API Mocking |

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      exclude: ['node_modules/', 'src/test/'],
    },
  },
});
```

### 10.2 E2E Testing

| Technology | Purpose |
|------------|---------|
| **Playwright** | Cross-browser E2E |
| **@axe-core/playwright** | Accessibility Testing |

```typescript
// e2e/export.spec.ts
import { test, expect } from '@playwright/test';

test('should export PNG successfully', async ({ page }) => {
  await page.goto('/');
  
  // Upload image
  await page.setInputFiles('input[type="file"]', 'test-fixtures/sample.jpg');
  
  // Wait for preview
  await expect(page.locator('[data-testid="preview-canvas"]')).toBeVisible();
  
  // Click create
  await page.click('button:has-text("Create")');
  
  // Wait for processing
  await expect(page.locator('[data-testid="processing-overlay"]')).toBeHidden({ timeout: 30000 });
  
  // Start download
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('[data-testid="download-button"]'),
  ]);
  
  expect(download.suggestedFilename()).toMatch(/\.png$/);
});
```

### 10.3 Visual Regression Testing

```typescript
// Use Playwright's built-in screenshot comparison
test('color palette matches snapshot', async ({ page }) => {
  await page.goto('/');
  await page.setInputFiles('input[type="file"]', 'test-fixtures/sample.jpg');
  await page.click('button:has-text("Create")');
  await expect(page.locator('[data-testid="processing-overlay"]')).toBeHidden();
  
  await expect(page.locator('[data-testid="color-palette"]')).toHaveScreenshot('palette.png');
});
```

---

## 11. Deployment & Infrastructure

### 11.1 MVP Deployment (Static)

| Service | Purpose | Why |
|---------|---------|-----|
| **Vercel** | Hosting | Zero-config, global CDN, preview deployments |
| **Cloudflare Pages** | Alternative | Fastest global network, free tier |

```yaml
# vercel.json
{
  "framework": "vite",
  "buildCommand": "pnpm build",
  "outputDirectory": "dist",
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
```

### 11.2 Version 2.0 Infrastructure

```
┌─────────────────────────────────────────────────────────────────┐
│                    Cloudflare (Global Edge)                     │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │ Pages (SPA) │  │ Workers     │  │ R2 (Object Storage)     │  │
│  │             │  │ (API Edge)  │  │                         │  │
│  └─────────────┘  └──────┬──────┘  └─────────────────────────┘  │
└──────────────────────────┼──────────────────────────────────────┘
                           │
                    ┌──────▼──────┐
                    │   Neon      │
                    │ (Postgres)  │
                    │ Serverless  │
                    └─────────────┘
```

### 11.3 CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
name: CI/CD

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm typecheck
      - run: pnpm lint
      - run: pnpm test
      - run: pnpm build

  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
      - run: pnpm install
      - run: pnpm exec playwright install --with-deps
      - run: pnpm test:e2e

  deploy:
    needs: [test, e2e]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 12. Package Dependencies

### 12.1 Complete package.json (MVP)

```json
{
  "name": "color-by-number",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --fix",
    "format": "prettier --write .",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:e2e": "playwright test",
    "typecheck": "tsc --noEmit",
    "prepare": "husky"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "zustand": "^5.0.0",
    "immer": "^10.1.0",
    "framer-motion": "^11.15.0",
    "jspdf": "^2.5.2",
    "idb-keyval": "^6.2.1",
    "sonner": "^1.7.0",
    "vaul": "^1.1.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.6.0",
    "lucide-react": "^0.469.0",
    "react-dropzone": "^14.3.5",
    "react-hook-form": "^7.54.0",
    "@hookform/resolvers": "^3.9.0",
    "zod": "^3.24.0",
    "@use-gesture/react": "^10.3.1",
    "@radix-ui/react-dialog": "^1.1.0",
    "@radix-ui/react-dropdown-menu": "^2.1.0",
    "@radix-ui/react-slider": "^1.2.0",
    "@radix-ui/react-tabs": "^1.1.0",
    "@radix-ui/react-tooltip": "^1.1.0",
    "@radix-ui/react-checkbox": "^1.1.0",
    "@radix-ui/react-select": "^2.1.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react-swc": "^3.7.0",
    "autoprefixer": "^10.4.20",
    "eslint": "^9.17.0",
    "eslint-plugin-react": "^7.37.0",
    "eslint-plugin-react-hooks": "^5.1.0",
    "husky": "^9.1.0",
    "lint-staged": "^15.2.0",
    "postcss": "^8.4.49",
    "prettier": "^3.4.0",
    "prettier-plugin-tailwindcss": "^0.6.0",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.7.0",
    "typescript-eslint": "^8.19.0",
    "vite": "^6.0.0",
    "vite-plugin-compression2": "^1.3.0",
    "vitest": "^2.1.0",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^14.5.0",
    "@playwright/test": "^1.49.0",
    "jsdom": "^25.0.0"
  },
  "lint-staged": {
    "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{json,md,css}": ["prettier --write"]
  }
}
```

### 12.2 Additional Dependencies (Version 2.0)

```json
{
  "dependencies": {
    "@tanstack/react-query": "^5.62.0",
    "@auth/core": "^0.37.0",
    "@aws-sdk/client-s3": "^3.700.0",
    "@aws-sdk/s3-request-presigner": "^3.700.0",
    "hono": "^4.6.0",
    "@hono/zod-validator": "^0.4.0",
    "drizzle-orm": "^0.38.0",
    "@neondatabase/serverless": "^0.10.0",
    "jose": "^5.9.0"
  },
  "devDependencies": {
    "drizzle-kit": "^0.30.0",
    "wrangler": "^3.99.0"
  }
}
```

---

## 13. Browser Support Matrix

| Browser | Minimum Version | Notes |
|---------|-----------------|-------|
| Chrome | 90+ | Full support |
| Firefox | 90+ | Full support |
| Safari | 15+ | Full support |
| Edge | 90+ | Full support |
| Mobile Chrome | 90+ | Touch optimized |
| Mobile Safari | 15+ | Touch optimized |

### 13.1 Required Browser APIs

| API | Usage | Fallback |
|-----|-------|----------|
| Canvas API | Image processing | Required (no fallback) |
| Web Workers | Background processing | Main thread (slower) |
| Blob API | File generation | Required |
| File API | Image upload | Required |
| IndexedDB | Local caching | localStorage (limited) |
| Service Worker | Offline support | Online only |
| Clipboard API | Copy palette | Manual copy |

### 13.2 Progressive Enhancement

```typescript
// lib/featureDetection.ts
export const features = {
  webWorkers: typeof Worker !== 'undefined',
  offscreenCanvas: typeof OffscreenCanvas !== 'undefined',
  serviceWorker: 'serviceWorker' in navigator,
  indexedDB: 'indexedDB' in window,
  clipboard: 'clipboard' in navigator,
  vibration: 'vibrate' in navigator,
  share: 'share' in navigator,
} as const;

export function checkRequiredFeatures(): boolean {
  const required = ['canvas', 'blob', 'file'];
  return required.every(f => features[f as keyof typeof features]);
}
```

---

## Summary

This tech stack provides:

✅ **Lightning Fast Performance**
- React 19 concurrent features
- Web Workers for processing
- Vite for instant HMR
- Edge deployment

✅ **Mobile Responsive**
- Touch gestures (@use-gesture)
- Mobile drawer (vaul)
- Responsive Tailwind utilities
- Safe area handling

✅ **Polished UI**
- shadcn/ui components
- Consistent design system
- Accessible by default (Radix)
- Toast notifications (sonner)

✅ **Micro-Interactions**
- Framer Motion animations
- Spring physics
- Haptic feedback
- Loading states

✅ **Modern & Maintainable**
- TypeScript throughout
- Zod validation
- Zustand state management
- Comprehensive testing

---

**End of Document**
