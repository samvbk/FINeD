# FINeD - Personal Finance Dashboard with AI Assistant

## Project Overview
FINeD is a modern personal finance management application featuring an AI-powered financial assistant (FINN AI) that provides spending insights, budget suggestions, and smart savings recommendations. The application combines beautiful UI/UX with powerful analytics and intelligent automation.

---

## Wireframe

### Page 1 - Dashboard
![Dashboard](./images/page1-dashboard.jpg)

### Page 2 - Kanban Expense Board
![Kanban Board](./images/page2-kanban-board.jpg)

### Page 3 - Analytics
![Analytics](./images/page3-analytics.jpg)

### Page 4 - Savings Goals
![Savings Goals](./images/page4-savings-goals.jpg)

### Add Expense Modal
![Add Expense Modal](./images/modal-add-expense.jpg)

### AI Assistant Panel (FINN AI)
![AI Assistant](./images/panel-ai-assistant.jpg)

### Page 5 - Settings & Profile
![Settings](./images/page5-settings.jpg)

---

## DESIGN THEME

### Overview
The aesthetic is quietly confident — bold display typography, generous spacing, and gallery-frame card surfaces. The mood is professional and modern without being sterile. High information density balanced by breathing room.

### Color Palette
| Color | Hex | Purpose |
|-------|-----|---------|
| Primary | #6366F1 | CTAs, active states, links, focus rings, interactive highlights — indigo |
| Primary Hover | #4F46E5 | Darker indigo for hover states on primary elements |
| Secondary | #20970B | Reserved exclusively for DESIGN.md brand highlight — green |
| Neutral | #9C9C9C | Muted text, placeholders, timestamps, disabled states |
| Background | #FAFAFA | Page background, light warm gray |
| Surface | #FFFFFF | Cards, panels, modals, nav backdrop |
| Text Primary | #0A0A0A | Headings, body text, primary labels — near-black |
| Text Secondary | #6B6B6B | Descriptions, metadata, secondary labels |
| Border | #E8E8EC | Card borders, dividers, input borders |
| Success | #10B981 | Published status, confirmations, positive indicators |
| Warning | #F59E0B | Pending states, caution banners |
| Error | #EF4444 | Destructive actions, validation errors, rejected status |

### Typography
- **Display Font**: General Sans — loaded from Fontshare
- **Body Font**: DM Sans — loaded from Google Fonts
- **Code Font**: JetBrains Mono — loaded from Google Fonts

Display and heading text uses General Sans at bold weight with tight letter spacing (-0.03em to -0.04em). Body and UI text uses DM Sans at regular and medium weights. The contrast between the geometric display font and the humanist body font creates a refined editorial feel. Code blocks, API keys, and CLI commands use JetBrains Mono at regular weight.

**Type Scale:**
- Display: 72px
- Headline: 60px
- Section heading: 32px
- Subhead: 24px
- Body: 15px
- Small: 13px
- Caption: 12px
- Overline: 11px uppercase

### Elevation & Shadows
This design uses minimal shadows:
- Cards rest flat with a 1px border
- Cards gain subtle shadow on hover: `0 8px 30px rgba(0,0,0,0.08)` with -2px vertical lift
- Primary buttons gain tinted glow on hover: `0 4px 12px rgba(99,102,241,0.35)`
- Navigation uses backdrop-blur rather than shadow
- Dropdowns/popovers use shadow-lg
- Focus states use 3px indigo ring: `0 0 0 3px rgba(99,102,241,0.12)`

### Component Specifications

**Buttons**
- Primary: indigo fill with white text, 6px radius, medium weight
- Secondary: transparent background with 1px border, same radius
- Ghost: no border or background, text color change on hover
- Destructive: red text with red border
- All buttons shift up 1px on hover
- Sizes: small (32px), medium (38px), large (44px)

**Cards**
- White surface, 1px subtle border, 12px radius, overflow hidden
- Kit preview cards: 200px image area on top, content area below with name, author avatar, and stats
- Hover lifts 2px with increased shadow
- Transition duration: 200ms

**Inputs**
- 1px subtle border, surface background, 6px radius
- Padding: 10px vertical and 14px horizontal
- Font size: 14px
- Focus: border turns indigo with 3px rgba ring
- Error: border turns red
- Placeholder: muted color

**Chips & Status Badges**
- Tag chips: rounded-full (pill shape), gray-100 background, gray-600 text
- Padding: 4px vertical and 12px horizontal, 12px font size
- Active state: indigo background with white text
- Status chips: same shape, semantic colors (green for published, yellow for pending, red for rejected)

**Lists**
- Stacked rows with 1px dividers
- Each row: flex with space-between, 12px vertical and 16px horizontal padding
- Hover: subtle background change

**Checkboxes**
- 20px size, rounded-full
- Gray-200 unchecked, indigo checked with white checkmark
- Used as toggle switches for preferences

**Navigation**
- Sticky top nav with backdrop-blur
- 56px height, 1px bottom border
- Logo left, links center (desktop) or hamburger drawer (mobile), user avatar dropdown right
- Nav links: 14px medium weight, hover shows background change

**Search**
- Global search triggered by ⌘K
- Rounded-xl bar with magnifying glass icon and keyboard shortcut badge

### Spacing System
- **Base Unit**: 4px
- **Scale**: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px
- **Component Padding**: small 8×12, medium 10×16, large 12×24
- **Section Spacing**: 32px mobile, 48px tablet, 64px desktop
- **Container Max Width**: 1280px with 24px horizontal padding
- **Card Grid Gap**: 20-24px

### Border Radius
- 4px: Tags, chips, badges, inline code
- 6px: Buttons, inputs, selects
- 8px: Metadata cards, dropdowns, panels
- 12px: Kit preview cards, search bar, featured sections
- 9999px: Avatars, status dots, pill badges

### Design Dos and Don'ts

**Do:**
- Use indigo (#6366F1) only for interactive elements — never for decoration
- Maintain the 4px spacing grid for all padding, margins, and gaps
- Use General Sans for headings and DM Sans for body
- Keep kit cards at 12px radius and buttons/inputs at 6px
- Provide sufficient contrast in both light and dark modes
- Use semantic colors (green/yellow/red) for status indicators

**Don't:**
- Use pure black (#000000) or pure white (#FFFFFF) for text
- Add decorative gradients or illustrations
- Use shadows on static elements (only on hover and focus)
- Use more than two font weights on a single screen
- Place more than one primary (filled indigo) button in the same view section
- Overcrowd the dashboard or use bright white backgrounds

---

## TECH STACK

### Frontend
- **Framework**: Next.js with React
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, GSAP
- **State Management**: Zustand
- **Charting**: Recharts / D3.js

### Backend
- **Runtime**: Node.js with NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma

### AI Integration
- AI financial assistant chatbot
- Expense analysis
- Budget suggestions
- Smart savings recommendations
- Predictive spending alerts

---

## FEATURES

### 1. Dashboard
- Total balance display
- Monthly spending overview
- Savings amount
- Budget left indicator
- Animated analytics cards
- Income vs expense charts
- Category donut chart
- Recent transactions list
- Floating add expense button
- Skeleton loading states
- Animated counters

### 2. Kanban Expense Board
**Columns:**
- Planned
- Pending
- Paid
- Savings

**Features:**
- Drag and drop expense cards
- Priority badges
- Animated card movement
- Real-time totals
- Add new card modal
- Progress bars for savings goals

### 3. Analytics Page
- Spending trend line graph (Bezier curve with gradient fill)
- Monthly comparison bars (stacked bars - income vs expense)
- Savings progress rings (SVG circular rings per goal)
- Category breakdown charts (horizontal bars - animated)
- Time filters: Weekly, Monthly, Yearly
- AI-generated insights
- Smooth chart animations

### 4. Savings Goals
- Circular animated progress rings
- Goal deadline countdown
- Goal cards with metadata
- Add/edit/delete goals
- AI savings recommendations

### 5. Add Expense Modal
**Fields:**
- Expense name (text input)
- Amount (₹ currency input)
- Category (icon-based selection)
- Date (date picker)
- Priority (High/Medium/Low badges)
- Notes (textarea)

**Features:**
- Smooth modal animations
- Validation animations on error
- Category icons bounce on hover
- Success toast notification
- Keyboard shortcuts support
- Smart category prediction

**Categories:**
- Food, Rent, Travel, Shop
- Bills, Entertainment, Education, Health

### 6. AI Assistant Panel (FINN AI)
**Features:**
- Chat interface with message history
- Spending alerts and insights
- Savings suggestions
- Budget warnings
- AI-generated monthly reports
- Personalized recommendations
- Natural conversation UI
- Typing animations
- Streaming responses

**Insights Examples:**
- "Spending Alert: Food spending is 34% of monthly budget — above 30% threshold."
- "Savings Insight: You're saving 24.7% this month — great! Target is 30% for your goals."
- "Suggestion: Move ₹3,000 from entertainment to Emergency Fund to hit 70% this month."

### 7. Settings & Profile Page
- Dark mode toggle
- Notifications preferences
- AI assistant preferences
- Currency switcher (INR ₹)
- Export CSV/PDF functionality
- Budget limits per category
- Profile management
- Budget override alerts

---

## ANIMATION SPECIFICATIONS

- Smooth page transitions
- Hover glow effects on interactive elements
- Card tilt effect on hover
- Animated charts with smooth easing
- Skeleton loaders with pulse animation
- Floating particles in background
- Micro interactions on all clicks
- Button ripple effects
- Sidebar expand/collapse animation
- Modal slide animations
- AI typing animation for responses
- Counter animations for metrics
- Progress ring animations
- Stacked bar chart animations

---

## PERFORMANCE OPTIMIZATIONS

- Lazy loading of routes and components
- Optimized rendering with React.memo
- Virtualized lists for large datasets
- Fast page transitions with Next.js
- Code splitting per route
- Skeleton loading states to avoid CLS
- Debounced search and filtering
- Client-side caching strategies
- Chart debouncing for resize events
- Image optimization with next/image

---

## DATABASE SCHEMA

### Tables
- **users**: User profiles and preferences
- **expenses**: Individual expense records
- **categories**: Expense categories
- **savings_goals**: User savings goals and progress
- **budgets**: Budget limits per category
- **transactions**: Transaction history
- **ai_insights**: Generated AI insights and recommendations
- **notifications**: User notifications

---

## DEVELOPMENT GUIDELINES

### Do:
- Use reusable components with props
- Maintain clean architecture (separation of concerns)
- Use TypeScript everywhere (strict mode)
- Follow responsive design principles (mobile-first)
- Add accessibility support (ARIA labels, keyboard navigation)
- Optimize animations (use GPU acceleration)
- Use modern fintech UI principles
- Component-based structure with clear naming
- Server-side rendering where appropriate
- Proper error handling and validation
- Loading states on all async operations
- Prisma migrations for schema changes
- Secure API routes with validation
- JWT authentication
- Analytics tracking for user behavior

### Don't:
- Use outdated UI patterns
- Overcrowd the dashboard with information
- Use bright white backgrounds (use #FAFAFA)
- Create laggy animations (use will-change, transforms)
- Use inline CSS styles
- Hardcode data (use environment variables)
- Create poor mobile responsiveness
- Use unoptimized charts (virtualize if >100 points)
- Block UI during API calls (use loading states)
- Create long loading screens (target <3s)
- Make AI responses sound robotic
- Use inconsistent spacing (follow 4px grid)
- Use too many colors (stick to palette)
- Make charts unreadable (proper axis labels)

---

## UI STYLE REFERENCES
- Linear
- Stripe Dashboard
- Vercel
- Framer
- Modern fintech SaaS platforms

---

## EXTRA FEATURES

### Enhanced Functionality
- Real-time notifications for budget alerts
- Smart recurring expense detection and tracking
- Subscription tracker module
- Monthly PDF reports generation
- Expense heatmap calendar visualization
- Voice input for hands-free expense entry
- AI-generated financial health score
- Goal achievement celebration animation
- Offline support with sync
- PWA (Progressive Web App) support

---

## DELIVERY REQUIREMENTS

### Generate:
1. **Full Frontend Structure**
   - Pages and routes
   - Component hierarchy
   - Layout components

2. **Backend Architecture**
   - NestJS modules and services
   - Controller routes
   - Middleware configuration

3. **Folder Structure**
   - Organized by feature
   - Shared components
   - Utilities and helpers

4. **Database Schema**
   - Complete Prisma schema
   - Relationships and constraints
   - Migration setup

5. **API Routes**
   - RESTful endpoints
   - Request/response schemas
   - Error handling

6. **UI Components**
   - Reusable React components
   - Tailwind styling
   - TypeScript types

7. **Responsive Layouts**
   - Mobile-first approach
   - Breakpoint usage
   - Adaptive components

8. **Animation System**
   - Framer Motion configurations
   - GSAP animations
   - Transitions and keyframes

9. **Authentication Flow**
   - JWT implementation
   - Protected routes
   - Session management

10. **AI Integration Structure**
    - Chatbot integration
    - Prompt engineering
    - Response handling

11. **Deployment Setup**
    - Environment configuration
    - Build optimization
    - CI/CD pipeline

---

## Screenshots Reference

The application includes the following pages and features:

1. **Dashboard (Page 1)**: Main overview with balance, spending, and recent transactions
2. **Kanban Expense Board (Page 2)**: Drag-and-drop expense management
3. **Analytics (Page 3)**: Advanced charts and spending analysis
4. **Savings Goals (Page 4)**: Goal tracking with progress rings
5. **Add Expense Modal**: Modal dialog for adding new expenses
6. **AI Assistant (FINN AI)**: Chat panel with AI insights and suggestions
7. **Settings & Profile (Page 6)**: User preferences and configuration

All pages maintain consistent styling, color palette, and animation principles defined above.
