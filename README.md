# Namma Dabba

**Fresh Home-Cooked Meals Delivered Daily.**

[![GitHub Actions](https://img.shields.io/badge/build-passing-success?style=flat&logo=github)](#)
[![Next.js](https://img.shields.io/badge/nextjs-15-black?style=flat&logo=next.js)](#)
[![Prisma](https://img.shields.io/badge/prisma-5.22-black?style=flat&logo=prisma)](#)
[![PostgreSQL](https://img.shields.io/badge/postgresql-ready-#316192?style=flat&logo=postgresql)](#)

## Project Overview
Namma Dabba is a premium subscription-based meal delivery platform built as a modern SaaS-style app (not a traditional food ordering site). It supports:
- **College students**
- **Young professionals**
- **Corporate employees**

Core experiences:
- Subscription plans with **free trial** (3 meals)
- User dashboard: meals remaining, next delivery, profile & preferences
- Delivery scheduling: breakfast/lunch/snacks/dinner slots, calendar + timeline
- Pause/resume subscriptions with history
- Delivery tracking progress UI
- Meal ratings (1–5) with comments
- Coupon engine + admin coupon management
- Corporate portal (bulk plans, employees, reports)
- Admin dashboard with premium analytics charts

## Features
- Dark-mode only, premium SaaS UI with Framer Motion animations
- Next.js 15 App Router + TypeScript
- Tailwind CSS + shadcn-style components
- NextAuth v5 + role-based access (USER / ADMIN / CORPORATE)
- Zod validation for forms and APIs
- Prisma ORM with PostgreSQL schema
- Free trial tracking with anti-duplicate enforcement
- Subscription pause scheduling
- Order/delivery lifecycle statuses
- Recharts dashboards for admin analytics
- Seeded realistic data for products, subscriptions, orders, analytics, ratings
- Security: password hashing, protected routes, role checks, rate limiting

## Tech Stack
- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend**: Next.js Route Handlers + Server Actions
- **Auth**: NextAuth v5 + Prisma Adapter
- **DB**: PostgreSQL
- **ORM**: Prisma
- **Charts**: Recharts
- **Deploy**: Vercel

## Database Design
All data is modeled in Prisma under `prisma/schema.prisma`.
Key models:
- `User` (roles, profile, trial state)
- `Product` (catalog)
- `SubscriptionPlan` + `Subscription`
- `Order` + `DeliverySchedule` + `SubscriptionPause`
- `MealRating`
- `Coupon`
- `CorporateAccount` + `CorporateEmployee`
- `Analytics` + `ScrollEvent` + `ActivityLog` + `Notification`

See **DATABASE_SCHEMA.md** for details.

## Authentication Flow
- Register: user inputs (name, email, phone, age, occupation, company name, address, password)
- Login: NextAuth session handling
- Roles set via DB
- Middleware protects routes:
  - `/dashboard` => USER
  - `/admin` => ADMIN
  - `/corporate` => CORPORATE

See **API_DOCUMENTATION.md** for auth endpoints and callbacks.

## Analytics System
User and landing analytics are captured:
- Login count
- Session duration
- Page views
- Scroll depth funnel (25%/50%/75%/100%)
- Bounce rate
- Conversions (trial conversion + plan start)

Stored in the DB and summarized into the admin dashboard.

## Admin Dashboard
Admin sees:
- Total users, active users
- Revenue/orders/subscriptions
- Conversion rate
- Visitors/signups/orders/revenue charts
- Plan distribution
- Scroll depth funnel + conversion funnel

## Deployment Instructions
See **DEPLOYMENT.md**.

## Screenshots
> Placeholder section (add screenshots after first successful run/build).

## Architecture Diagram
> Placeholder (add diagram image later). This repo includes an ASCII diagram in **ARCHITECTURE.md**.

## Future Improvements
- SMS delivery confirmations (Twilio)
- Real-time delivery map and driver handoff
- Recommendation engine for meal preferences
- Multi-region batching & dynamic pricing
- Advanced A/B testing for landing conversions

## Business Case Study
Designed for conversion:
- Fast onboarding with premium look & feel
- Transparent trial usage
- Corporate bulk value proposition
- Clear delivery timeline and progress


