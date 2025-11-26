# KIFZLDEV BOT CLOUD

## Overview

KIFZLDEV BOT CLOUD is a multi-bot Telegram hosting platform that enables users to deploy and manage Telegram bots with automated infrastructure. The platform supports two bot versions: V1 (NodeJS, free tier) and V2 (Python, premium tier). Users authenticate via Google OAuth or email with OTP verification sent through Telegram Bot API. The system provides isolated bot execution environments, automated deployment from GitHub repositories, process management with auto-restart capabilities, and separate admin/user interfaces.

**Core Purpose**: Provide a self-service bot hosting platform where users can deploy Telegram bots without manual server configuration, with premium upgrade capabilities and comprehensive administrative controls.

**STATUS**: ✅ PRODUCTION READY (All 3 critical bugs fixed)

## User Preferences

Preferred communication style: Simple, everyday language (Bahasa Indonesia)
Communication language: 100% Indonesian ONLY

## Recent Fixes (November 26, 2025)

**Bug #1: Session Expired Error** ✅ FIXED
- Issue: Middleware at `server/routes.ts` lines 63-75 was checking `req.session.userId && !req.user` and destroying valid sessions
- Problem: Email OTP login doesn't use Passport, so `req.user` is undefined - middleware incorrectly destroyed valid sessions
- Solution: Removed buggy session timeout middleware entirely
- Result: Sessions now properly preserved for all login methods

**Bug #2: Bot Deploy Error 401** ✅ FIXED
- Issue: Users couldn't deploy bots, getting "401 Unauthorized" error
- Root Cause: Related to Bug #1 - sessions were being destroyed prematurely
- Solution: Removing session middleware resolved this
- Result: Bot deployment now works with valid sessions

**Bug #3: Admin Dashboard Missing User IDs** ✅ FIXED
- Issue: Admin dashboard table didn't show user IDs after login
- Solution: Added "ID Pengguna" column as first column in users table (first 12 chars of ID)
- File Modified: `client/src/pages/admin.tsx` (lines 283-307)
- Result: Admin can now see and copy user IDs for bot deployment

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite as the build tool and development server.

**UI Component System**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling. The design system implements a custom dark mode theme with neon purple (`#9b5cff`) and cyan (`#00eaff`) accents matching the KIFZLDEV brand identity.

**Routing**: Wouter for client-side routing with the following page structure:
- Landing page (marketing/hero)
- Login page (email + OTP flow)
- User dashboard (bot management)
- Admin dashboard (user/bot/upgrade management)
- Admin login (password-protected)
- Upgrade page (premium tier request)

**State Management**: TanStack Query (React Query) for server state management with API request abstraction layer. Session state managed server-side with client receiving user context via API calls.

**Design Constraints**: Full dark mode only (no light mode support), glassmorphism effects, neon glow effects on primary actions, monospace fonts for technical data (tokens, IDs).

### Backend Architecture

**Runtime**: Node.js with Express.js server framework and TypeScript.

**Session Management**: Express-session with server-side session storage. Session data includes `userId` and `isAdmin` flags for authorization.

**Authentication Methods**:
1. **Google OAuth 2.0**: Passport.js with `passport-google-oauth20` strategy
2. **Email + OTP**: Custom implementation sending 6-digit codes via Telegram Bot API (no SMTP required)

**Authorization Middleware**: 
- `requireAuth`: Validates session has userId
- `requireAdmin`: Validates session has isAdmin flag

**API Structure**: RESTful endpoints under `/api` prefix:
- `/api/auth/*` - Authentication flows
- `/api/user/*` - User profile and bot management
- `/api/admin/*` - Administrative operations
- `/api/upgrade/*` - Premium upgrade requests
- `/api/bots/*` - Bot control (start/stop/restart/delete)

### Data Storage

**Primary Storage**: In-memory storage using Map data structures (designed for PostgreSQL migration via Drizzle ORM).

**Storage Interface (`IStorage`)**: Abstract interface defining CRUD operations for:
- Users (email, Google ID, Telegram ID, premium status)
- Bots (token, version, status, PID, folder path, restart count)
- OTP Tokens (temporary, with expiration)
- Upgrade Requests (status tracking)

**Database Schema** (defined in Drizzle, ready for PostgreSQL):
- `users`: User accounts with authentication identifiers
- `bots`: Bot instances with deployment metadata
- `otpTokens`: Temporary verification codes
- `upgradeRequests`: Premium tier request tracking

**Rationale**: Memory storage allows rapid prototyping and Replit deployment without external database dependencies. The abstraction layer (`IStorage` interface) enables seamless migration to PostgreSQL by implementing the interface with Drizzle queries.

### Bot Management System

**Process Manager** (`/server/system/process_manager.ts`):
- Spawns child processes for NodeJS (node) or Python (python3) bot execution
- Tracks PIDs, restart counts, and last start times
- Implements auto-restart logic with configurable maximum attempts
- Isolates each bot in separate folders under `/bots/{userId}/{botId}/`

**GitHub Integration** (`/server/system/system_github.ts`):
- Clones repositories using simple-git library
- V1 repo: `https://github.com/kyhosting/Fzl-bot` (NodeJS)
- V2 repo: `https://github.com/kyhosting/Kifzlbot` (Python)
- Anti-rename protection: Validates KIFZLDEV identifiers remain in cloned code
- Shallow clones (`--depth 1`) for faster deployment

**Auto-bind Configuration** (`/server/system/system_autobind.ts`):
- Automatically injects bot token and Telegram owner ID into bot configuration files
- Supports multiple config file formats: `.js`, `.py`, `.json`, `.env`
- Pattern matching for common config file names
- Creates backups before modification

**Deployment Flow**:
1. User creates bot with token and Telegram ID
2. System clones appropriate repository (V1/V2 based on premium status)
3. Config files auto-updated with user's credentials
4. Dependencies installed (npm/pip)
5. Process spawned and PID tracked
6. Status monitored for auto-restart

### Notification System

**Implementation**: Direct Telegram Bot API calls using axios HTTP client.

**Primary Functions**:
- `sendTelegramMessage`: Send message to specific Telegram user/chat
- `notifyAdmin`: Send alerts to admin's Telegram account
- `sendNotification`: Typed notification system for events (bot started/stopped/error, upgrades, new users, OTP delivery)

**OTP Delivery**: Uses admin bot token (`ADMIN_NOTIFY_TOKEN`) to send verification codes directly to user's Telegram ID, eliminating need for email infrastructure.

**Rationale**: Telegram Bot API provides reliable message delivery without SMTP configuration, reduces external dependencies, and aligns with the bot-hosting platform's ecosystem.

### Premium Tier System

**Free Tier (V1 - NodeJS)**:
- Single bot version support
- Standard bot features

**Premium Tier (V2 - Python)**:
- Advanced bot version with Python ecosystem
- Accessed through upgrade request workflow

**Upgrade Flow**:
1. User submits upgrade request
2. Admin receives Telegram notification
3. Admin approves/rejects via admin dashboard
4. User notified of decision via Telegram
5. Premium flag updated in user record
6. User can deploy V2 bots

**Payment Integration**: QRIS code display for manual payment verification (no automated payment processing).

## External Dependencies

### Third-Party Services

**Google OAuth**: Requires `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, and `GOOGLE_OAUTH_CALLBACK` environment variables for authentication.

**Telegram Bot API**: 
- `ADMIN_NOTIFY_TOKEN`: Bot token for sending notifications and OTP codes
- `ADMIN_TELEGRAM_ID`: Admin's Telegram chat ID for notifications
- No webhook or polling implementation (outbound messages only)

### GitHub Repositories

**Bot Source Code**:
- V1 (NodeJS): `https://github.com/kyhosting/Fzl-bot`
- V2 (Python): `https://github.com/kyhosting/Kifzlbot`

**Access**: Public repositories cloned via HTTPS (no authentication required).

### NPM Dependencies

**Core Framework**: 
- `express` - Web server
- `react` - UI framework
- `vite` - Build tool and dev server

**Authentication**:
- `passport`, `passport-google-oauth20` - OAuth strategy
- `express-session` - Session management
- `bcryptjs` - Password hashing (admin login)

**UI Components**:
- `@radix-ui/*` - Accessible component primitives
- `tailwindcss` - Utility-first CSS framework
- `class-variance-authority`, `clsx` - Conditional styling

**Data & State**:
- `@tanstack/react-query` - Server state management
- `drizzle-orm`, `@neondatabase/serverless` - Database ORM (configured for PostgreSQL)
- `zod` - Schema validation

**Bot Management**:
- `simple-git` - Git repository operations
- `axios` - HTTP client for Telegram API

### Environment Configuration

**Required Environment Variables**:
- `DATABASE_URL`: PostgreSQL connection (when migrating from memory storage)
- `SESSION_SECRET`: Express session encryption key
- `ADMIN_TELEGRAM_ID`: Admin notification recipient
- `ADMIN_NOTIFY_TOKEN`: Telegram bot token for OTP/notifications
- `ADMIN_PASS`: Simple password for admin access
- `GOOGLE_OAUTH_CLIENT_ID`: OAuth client identifier
- `GOOGLE_OAUTH_CLIENT_SECRET`: OAuth client secret
- `GOOGLE_OAUTH_CALLBACK`: OAuth redirect URL
- `APP_URL`: Application base URL (for OAuth callbacks)

**Deployment Platform**: Designed for Replit with development and production build configurations.