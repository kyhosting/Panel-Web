# KIFZLDEV BOT CLOUD - Design Guidelines

## Design Approach
**Custom Dark + Neon Theme** - This platform requires a specific aesthetic matching the KIFZLDEV brand identity with full dark mode and neon accents.

## Core Design Principles
- **High-Tech Bot Platform**: Convey technical sophistication and automation
- **Clear Hierarchy**: Separate user and admin experiences distinctly
- **Trust & Security**: Professional dark interface that inspires confidence in bot hosting

---

## Color System

### Base Colors
- **Background**: `#0a0a0a` (Deep black)
- **Surface**: `#1a1a1a` (Dark grey for cards)
- **Neon Purple**: `#9b5cff` (Primary accent)
- **Neon Cyan**: `#00eaff` (Secondary accent)
- **Text Primary**: `#ffffff`
- **Text Secondary**: `#a0a0a0`
- **Success**: `#00ff88`
- **Error**: `#ff4444`

### Usage
- Neon purple for primary CTAs, sidebar highlights, active states
- Neon cyan for secondary actions, status indicators, links
- Glassmorphism overlays with `rgba(155, 92, 255, 0.1)` tints

---

## Typography

### Font Stack
- **Primary**: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- **Monospace**: 'JetBrains Mono', 'Fira Code', monospace (for tokens, IDs)

### Hierarchy
- **H1**: 2.5rem, font-weight 700, neon purple gradient
- **H2**: 2rem, font-weight 600
- **H3**: 1.5rem, font-weight 600
- **Body**: 1rem, font-weight 400
- **Small**: 0.875rem, font-weight 400
- **Code/Token**: 0.875rem, monospace, cyan color

---

## Layout System

### Spacing Units
Tailwind spacing: 2, 4, 6, 8, 12, 16, 20, 24 (consistent throughout)

### Grid Structure
- **Sidebar**: Fixed 280px width, neon purple gradient background, blur backdrop
- **Main Content**: Fluid with max-width 1400px, padding x-8
- **Cards**: Grid layout with gap-6, responsive (1 col mobile, 2-3 cols desktop)

---

## Component Library

### Navigation
**Sidebar (User & Admin)**
- Vertical navigation with neon purple gradient background
- Logo at top with glow effect
- Menu items with hover states (cyan glow)
- Active state: full neon purple background with box shadow
- User profile section at bottom with status badge

### Cards (Glassmorphism Style)
- Background: `rgba(26, 26, 26, 0.6)`
- Border: 1px solid `rgba(155, 92, 255, 0.3)`
- Backdrop blur: 10px
- Border radius: 16px
- Box shadow: `0 8px 32px rgba(155, 92, 255, 0.15)`
- Hover: Lift effect with increased purple shadow

### Buttons
**Primary (Neon Purple)**
- Background: Purple gradient
- Glow effect: `box-shadow: 0 0 20px rgba(155, 92, 255, 0.6)`
- Hover: Intensified glow
- Padding: py-3 px-6
- Border radius: 12px

**Secondary (Neon Cyan)**
- Background: Cyan with lower opacity
- Glow effect: `box-shadow: 0 0 15px rgba(0, 234, 255, 0.4)`
- Border: 1px cyan outline

**Danger/Stop**
- Red tint with appropriate glow

### Forms
**Input Fields**
- Dark background `#1a1a1a`
- Neon purple border on focus with glow
- Padding: py-3 px-4
- Border radius: 10px
- Placeholder: `#606060`
- Monospace font for token inputs

**Labels**
- Text secondary color
- Font size: 0.875rem
- Margin bottom: 8px

### Bot Status Cards
- Display bot name, status (running/stopped), uptime
- Status indicator: Pulsing cyan dot for active, gray for stopped
- Quick actions: Restart, Stop, Delete buttons inline
- Token display: First 6 chars + `****` with copy button
- Glassmorphism card with purple border when active

### Status Badges
- **Active/Running**: Green background with pulse animation
- **Stopped**: Gray with no animation
- **Premium**: Purple gradient with star icon
- **Free**: Cyan outline only
- Padding: py-1 px-3, border radius: 20px

### Tables (Admin Panel)
- Dark background rows with alternating slightly lighter shade
- Header: Neon purple background
- Borders: Subtle purple `rgba(155, 92, 255, 0.2)`
- Hover row: Purple glow highlight

### Modals/Overlays
- Dark backdrop with blur: `rgba(10, 10, 10, 0.8)` backdrop-blur-sm
- Modal card: Glassmorphism with neon purple border
- Centered with scale-in animation

---

## Page-Specific Layouts

### Landing/Index Page
- Full-screen hero with neon gradient overlay
- Animated neon lines or particles background
- Large heading: "KIFZLDEV BOT CLOUD"
- Subheading explaining multi-bot hosting
- Two prominent CTAs: "Login with Google" (purple), "Login with Email" (cyan)
- Features section: 3-column grid showcasing V1/V2 bots, auto-deploy, admin panel
- Dark section with testimonials or bot count statistics

### Login Page (Email)
- Centered card (max-width 450px)
- Logo at top with glow
- Email input field
- Telegram ID input with helper text: "Get your ID from @userinfobot"
- "Send OTP" button (purple glow)
- OTP verification: 6-digit input boxes with purple focus states
- Alternative login option: "Continue with Google" button

### User Dashboard
- Sidebar navigation: Dashboard, My Bots, Upgrade to V2
- Header: Welcome message + username
- Status cards row: Total bots, Active bots, Premium status
- "Add New Bot" section: Collapsible form with token + Telegram ID inputs, "Run Bot" button
- Bot list: Grid of glassmorphism cards showing each bot with controls
- Empty state: Illustration + "Start your first bot" CTA

### Admin Dashboard
- Different sidebar: Users, All Bots, Upgrade Requests, Settings
- Overview stats: Total users, Active bots, Pending upgrades
- Tables for users, bots, requests with action buttons
- Upgrade modal: User ID dropdown, token input, Telegram ID input, "Deploy V2" button

### QRIS Upgrade Page
- Centered layout
- Heading: "Upgrade to Premium V2"
- Benefits list with checkmarks (cyan)
- QRIS code image display (large, centered)
- Payment instructions
- "I've Paid" button (purple glow) - triggers upgrade request

---

## Visual Effects

### Glow Effects
- All primary buttons have neon glow shadows
- Active states intensify glow
- Sidebar items glow on hover

### Animations
- Page transitions: Fade + slight slide
- Card hover: Lift (translateY -4px) + enhanced shadow
- Button hover: Glow intensity increase
- Loading states: Pulsing neon rings
- Status indicators: Pulse animation for active bots

### Glassmorphism
- Cards use backdrop-filter blur with semi-transparent backgrounds
- Layered with subtle neon borders

---

## Accessibility
- All text maintains WCAG AA contrast against dark backgrounds
- Focus states clearly visible with neon outlines
- Token values use monospace fonts for readability
- Error messages in red with appropriate contrast

---

## Responsive Behavior
- **Mobile**: Sidebar collapses to hamburger menu, single column layouts
- **Tablet**: 2-column grids, condensed sidebar
- **Desktop**: Full sidebar, 3-column grids, optimal spacing

---

This design creates a distinctive, high-tech aesthetic appropriate for a bot hosting platform while maintaining professional usability and clear information hierarchy.