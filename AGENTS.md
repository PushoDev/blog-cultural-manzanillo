# AGENTS.md - Development Guide for Agents

## Project Overview

This is a Laravel 13 application with React (Inertia.js) frontend using shadcn/ui components. It uses:

- **Backend**: Laravel 13, PHP 8.3+, Fortify for authentication
- **Frontend**: React 19, Inertia.js, TypeScript, Tailwind CSS v4
- **Testing**: Pest PHP
- **UI**: shadcn/ui with Radix UI primitives, Lucide icons

---

## Build Commands

### Setup & Development

```bash
# Full project setup (installs deps, builds assets)
composer setup

# Run development server with queue
composer dev

# Run with SSR enabled
composer dev:ssr
```

### Testing

```bash
# Run all tests
composer test

# Run a single test file
./vendor/bin/pest tests/Feature/Auth/AuthenticationTest.php

# Run a specific test
./vendor/bin/pest --filter=test_name tests/Feature/Auth/AuthenticationTest.php

# Run tests with coverage
./vendor/bin/pest --coverage
```

### Linting & Formatting

```bash
# PHP lint (Pint)
composer lint          # Fix issues
composer lint:check    # Check only

# Frontend lint (ESLint)
npm run lint          # Fix issues
npm run lint:check    # Check only

# Frontend format (Prettier)
npm run format        # Fix issues
npm run format:check  # Check only

# Type checking
npm run types:check

# Full CI check (lint + format + types + tests)
composer ci:check
```

### Build

```bash
# Build frontend assets
npm run build

# Build with SSR
npm run build:ssr
```

---

## Code Style Guidelines

### General

- **PHP**: Follow Laravel conventions, use PSR-12
- **TypeScript**: Strict mode, prefer `type` over `interface` for simple types
- **Tailwind CSS v4**: Use utility classes with CSS variables for theming
- **EditorConfig**: 4-space indentation for PHP, 4-space for TypeScript (configured in `.editorconfig`)

### PHP Conventions

**Imports** (see `app/Http/Controllers/Settings/ProfileController.php`):

```php
use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\ProfileUpdateRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
```

- Use fully qualified class names for Laravel facades when unclear
- Order imports: Laravel core, third-party, app code
- Group by: Built-in, External, Internal

**Types**:

- Use PHP 8.3+ typed properties: `public function foo(): Response`
- Use attributes for Eloquent: `#[Fillable(['name', 'email'])]`, `#[Hidden(['password'])]`

**Methods**:

- Use return type hints: `public function update(Request $request): RedirectResponse`
- Use docblocks for complex return types

**Error Handling**:

- Use form requests for validation (`app/Http/Requests/`)
- Use `try/catch` for operations that may fail
- Return appropriate HTTP responses: `redirect()`, `back()->withErrors()`

### TypeScript/React Conventions

**Imports** (from `eslint.config.js`):

- Use path aliases: `@/components`, `@/lib/utils`, `@/hooks`
- Order imports: builtin, external, internal
- Use `type` imports: `import type { User } from '@/types'`

```typescript
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { User } from '@/types';
```

**Types**:

- Use `interface` for component props
- Use `type` for unions, intersections, utility types

**Components**:

- Use functional components with arrow functions or `function` keyword
- Add `"use client"` directive for client-side interactivity
- Use shadcn/ui patterns with `cva` for variants

**Naming**:

- Components: PascalCase (`UserMenu.tsx`)
- Hooks: camelCase with `use` prefix (`useAppearance.tsx`)
- Utils: camelCase (`cn.ts`)
- Types: PascalCase (`User.ts`)

### shadcn/ui Guidelines

- Install components with: `npx shadcn@latest add button`
- Components are in `resources/js/components/ui/`
- Use `cn()` utility for class merging (from `@/lib/utils`)
- Use `cva()` for variant components
- Follow patterns from skill: `shadcn-ui`

### Laravel Guidelines

- Use Eloquent ORM with proper relationships
- Use form requests for validation (`app/Http/Requests/`)
- Use service classes for business logic
- Follow RESTful controller patterns
- Use Pest for testing with `expect()` syntax

---

## Key File Locations

| Purpose       | Path                                    |
| ------------- | --------------------------------------- |
| Models        | `app/Models/`                           |
| Controllers   | `app/Http/Controllers/`                 |
| Requests      | `app/Http/Requests/`                    |
| Middleware    | `app/Http/Middleware/`                  |
| UI Components | `resources/js/components/ui/`           |
| Pages         | `resources/js/pages/`                   |
| Layouts       | `resources/js/layouts/`                 |
| Types         | `resources/js/types/`                   |
| Tests         | `tests/Feature/`, `tests/Unit/`         |
| Routes        | `routes/web.php`, `routes/settings.php` |

---

## Skills Reference

When working on specific tasks, load these skills:

- **Laravel**: Use `laravel-specialist` for backend, Eloquent, API resources, queues
- **shadcn/ui**: Use `shadcn-ui` for UI components, forms with React Hook Form + Zod

---

## Environment

- PHP: 8.3+ (tested on 8.3, 8.4, 8.5)
- Node: 22
- Database: SQLite (default), MySQL/PostgreSQL supported
