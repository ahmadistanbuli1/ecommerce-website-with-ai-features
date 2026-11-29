# AI Budget

AI Budget is a full-stack e-commerce platform built with Next.js, TypeScript, Prisma, and PostgreSQL. Beyond standard online shopping workflows, it integrates an AI-powered Budget Planner that helps shoppers turn a spending limit and a short prompt into a structured, ready-to-buy product bundle—complete with reasoning for each recommendation.

---

## Overview

Online grocery and retail shopping often involves constant mental math: adding items, checking totals, removing products to stay within a limit, and comparing alternatives. AI Budget approaches this problem directly by combining a traditional storefront with a goal-driven planning assistant.

Users can browse products, save favorites to a wishlist, manage their shopping cart with real-time stock checks, and complete purchases through Stripe. Whenever they want guidance, they can open the AI Planner, define a maximum budget and context, review the suggested bundle, and move approved items straight into their cart.

---

## Key Features

### Storefront and Product Discovery

- Responsive product catalog organized by categories, tags, and active inventory status.
- Detailed product pages with pricing, descriptions, stock availability, and nutritional metadata.
- Light and dark mode support with a clean, accessible interface.

### AI Budget Planner

- Generates tailored product bundles based on user-provided context and a strict maximum budget.
- Stores each plan as a persistent record (`DRAFT`, `APPLIED_TO_CART`, or `ARCHIVED`) along with per-item AI reasoning and price snapshots.
- Allows users to review suggested items and move an entire bundle to their shopping cart in a single action.

### Shopping Cart and Checkout

- Persistent server-backed cart synchronized across sessions.
- Strict server-side validation for item quantities, active product status, and available stock before every update.
- Transactional cart updates to prevent inconsistent state, integrated with Stripe Checkout for payment processing.

### Wishlist

- One-click toggle functionality from product cards backed by a single idempotent endpoint (`/api/wishlist/toggle`).
- Race-condition protection at both the database and API layers.
- Live item counter in the navigation bar and a dedicated `/wishlist` view.
- Authentication-gated interaction that redirects guests to `/signin`.

### Authentication and Role-Based Admin Panel

- Authentication handled via Clerk with automatic database synchronization on sign-in (`/api/auth`).
- Role-based access control distinguishing `CUSTOMER` and `ADMIN` accounts.
- Dedicated `/admin` dashboard protected by server-side role verification for managing products, orders, and users.

---

## Architecture and Engineering Decisions

The codebase is structured around clear separation of concerns to keep features predictable and maintainable as the application grows:

- **Service and Interface Layer (`src/services`, `src/interfaces`):** All API communication is encapsulated behind TypeScript interfaces (such as `ICartService` and `IWishlistService`) and implemented with Axios classes. This decouples React components from HTTP details and simplifies mocking during testing.
- **Custom Hooks Layer (`src/hooks`):** Built on TanStack React Query to manage server state, caching, and automatic query invalidation. Repetitive mutation logic is extracted into shared internal helpers while keeping exported hooks focused on single responsibilities.
- **UI State (`src/store`):** Lightweight Zustand stores manage client-only UI state such as the shopping cart drawer and AI Planner sheet.
- **Zero-Trust API Routes (`src/app/api`):** Every mutating route validates authentication on the server, verifies input payloads, and re-checks product availability and stock directly against PostgreSQL rather than trusting client-supplied values.
- **Centralized Error Handling (`src/lib/HttpError.ts`, `src/lib/handleError.ts`):** Route handlers throw typed `HttpError` instances that are translated into consistent HTTP responses while safely rethrowing internal Next.js control-flow signals.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** Clerk
- **Payments:** Stripe
- **Server State & Data Fetching:** TanStack React Query, Axios
- **Client UI State:** Zustand
- **Styling & Components:** Tailwind CSS, shadcn/ui, Lucide Icons, Sonner
- **Package Manager:** pnpm
- **Deployment:** Vercel

---

## Database Design

The application uses PostgreSQL managed through Prisma ORM. The schema is designed around relational integrity, predictable query performance, and historical accuracy:

- **User:** Stores internal user records mapped to Clerk via a unique `clerkId`, along with `email` and `role` (`ADMIN` or `CUSTOMER`).
- **Product:** Holds catalog details, integer-based pricing, `stock`, `tags`, optional `nutritionalInfo` (JSON), and an `isActive` flag. Indexed on `(category, isActive, price)` to optimize catalog filtering.
- **Cart and CartItem:** Models a one-to-one user cart with unique `(cartId, productId)` constraints so each product appears once per cart with an accurate quantity.
- **WishlistItem:** A direct join table linking `User` and `Product` with a composite unique constraint on `(userId, productId)` to prevent duplicate entries and a composite index on `(userId, createdAt)` for fast chronological retrieval.
- **BudgetPlan and BudgetItem:** Captures AI-generated shopping plans, user prompts, budget caps, approval flags, AI reasoning, and `priceAtSuggestion` snapshots.
- **Order and OrderItem:** Tracks order lifecycle states (`PENDING`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`), `stripeSessionId`, and `priceAtBuy`. Order relationships use `onDelete: Restrict` to protect historical financial records, while non-financial entities like cart and wishlist items use `onDelete: Cascade`.

---

## Project Structure

```text
src/
├── app/
│   ├── (admin)/          # Protected admin layout and management pages
│   ├── api/              # Next.js Route Handlers (auth, cart, wishlist, checkout, etc.)
│   ├── products/         # Product catalog and detail routes
│   ├── wishlist/         # User wishlist page
│   └── layout.tsx        # Root layout and providers
├── components/           # Reusable UI components (Navbar, Product, sheets, etc.)
├── hooks/                # React Query hooks for queries and mutations
├── interfaces/           # DTOs and service contracts
├── lib/                  # Prisma client, auth helpers, error handling, utilities
├── services/             # Axios-based API service implementations
└── store/                # Zustand stores for UI state
prisma/
└── schema.prisma         # PostgreSQL schema and relations
```

---

## Getting Started

### Prerequisites

- Node.js 20 or later
- pnpm
- A PostgreSQL database
- Accounts and API keys for Clerk, Stripe, and your AI provider

### Installation

1. Clone the repository:

```bash
git clone https://github.com/ahmadistanbuli1/ecommerce-website-with-ai-features.git
cd ecommerce-website-with-ai-features
```

2. Install dependencies:

```bash
pnpm install
```

3. Create a `.env` file in the project root and configure your environment variables:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."

STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

_(Add any AI provider API key required by your AI Planner route handler.)_

4. Run database migrations and generate the Prisma client:

```bash
pnpm exec prisma migrate dev
pnpm exec prisma generate
```

5. Start the development server:

```bash
pnpm run dev
```

The application will be available at `http://localhost:3000`.

---

## Production Build and Deployment

To verify the production build locally before deploying:

```bash
pnpm run build
pnpm run start
```

When deploying to Vercel:

1. Configure all required environment variables in the Vercel project settings.
2. Ensure Prisma Client is generated during the build step (`prisma generate && next build` or a `postinstall` script in `package.json`).
3. Apply database migrations to your production database using `prisma migrate deploy`.
4. Update `NEXT_PUBLIC_APP_URL` and any webhook endpoints (such as Stripe) to match your live domain.
