# Live Score - Frontend Coding Challenge

A responsive live-score website built with Next.js, TypeScript, React, and Styled Components. This application displays real-time sports match data with filtering capabilities.

## 🚀 Features

- **Real-time Match Display**: View sports matches with live scores and status updates
- **Smart Filtering**: Filter matches by:
  - ALL - Display all matches
  - RESULT - Finished matches
  - LIVE - Matches currently in progress
  - UPCOMING - Matches that haven't started yet
- **Match Counter**: Each filter shows the number of matching games
- **Responsive Design**: Fully responsive layout that works on mobile, tablet, and desktop
- **Live Indicators**: Visual indicators for live matches with animated pulse effect
- **Multiple Match States**:
  - LIVE (in-progress matches with minute display)
  - FT (Full Time - finished matches)
  - HT (Half Time - with special visual indicator)
  - VS (Pre-match/upcoming)
  - CANCELLED (cancelled matches)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Styled Components
- **Testing**: Jest + React Testing Library (Unit), Playwright (E2E)
- **Linting**: ESLint with TypeScript and React Hooks plugins
- **Font**: Barlow (Google Fonts)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18.0.0 or higher)
- npm or yarn package manager

## 🔧 Installation

1. Clone the repository or navigate to the project directory:
```bash
cd FEChallenge
```

2. Install dependencies:
```bash
npm install
```

## 🚀 Running the Application

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will be available at [http://localhost:4343](http://localhost:4343)

### Production Build

Build the application for production:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

The production server will also run on port 4343.

### Linting

Check code quality with ESLint:
```bash
npm run lint
```

## 🧪 Testing

The project includes both unit tests and end-to-end tests for comprehensive coverage.

### Unit Tests (Jest + React Testing Library)

Run unit tests:
```bash
npm test                  # Run all unit tests
npm run test:watch        # Run in watch mode
npm run test:coverage     # Generate coverage report
```

Unit tests cover:
- **Components**: MatchCard, FilterTabs with full rendering and interaction tests
- **Utilities**: Filter logic, match helpers, and data processing functions
- **Hooks**: Custom hooks like useMatchFilters
- **Type Safety**: Zod schema validation

### End-to-End Tests (Playwright)

Run E2E tests:
```bash
npm run test:e2e          # All browsers, console output
npm run test:e2e:chromium # Chrome only (faster)
npm run test:e2e:ui       # Interactive UI mode
npm run test:e2e:headed   # Watch tests run in browser
```

Generate HTML Report (Optional):
```bash
npm run test:e2e:html     # Generates HTML report
npm run test:e2e:report   # Opens report in browser
```

**Note:** By default, tests only show console output. HTML reports are not automatically generated to keep your workspace clean.

E2E tests cover:
- **Match Display**: Rendering of match cards, team names, scores, and metadata
- **Filtering**: All filter types (ALL, RESULT, LIVE, UPCOMING)
- **Responsive Design**: Desktop, tablet, and mobile layouts
- **Match Status**: Display of different match states (FT, VS, LIVE, HT)
- **User Interactions**: Filter clicks, state changes, and UI updates
- **Cross-browser**: Tests run on Chromium, Firefox, WebKit, and mobile browsers

### Run All Tests

To run both unit tests and E2E tests:
```bash
npm run test:all
```

## 📁 Project Structure

```
FEChallenge/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with font and styles
│   └── page.tsx                 # Main page component
├── components/                  # React components (modular structure)
│   ├── MatchCard/
│   │   ├── MatchCard.tsx        # Component logic
│   │   ├── MatchCard.styles.ts  # Styled components
│   │   └── MatchCard.test.tsx   # Unit tests
│   ├── FilterTabs/
│   │   ├── FilterTabs.tsx       # Component logic
│   │   ├── FilterTabs.styles.ts # Styled components
│   │   └── FilterTabs.test.tsx  # Unit tests
│   ├── MatchList/
│   │   ├── MatchList.tsx        # Main list component
│   │   └── MatchList.styles.ts  # Styled components
│   ├── ErrorBoundary/
│   │   └── ErrorBoundary.tsx    # Error boundary component
│   └── index.ts                 # Barrel exports for clean imports
├── hooks/                       # Custom React hooks
│   └── useMatchFilters.ts       # Filter state management hook
├── types/                       # TypeScript type definitions
│   └── match.ts                 # Match data types
├── schemas/                     # Zod validation schemas
│   └── match.schema.ts          # Match data validation
├── utils/                       # Utility functions
│   ├── filters.ts               # Filtering logic
│   ├── matchHelpers.ts          # Match status helpers
│   └── __tests__/               # Unit tests for utilities
│       └── filters.test.ts
├── constants/                   # Application constants
│   └── match.ts                 # Match-related constants
├── styles/                      # Global styling
│   ├── GlobalStyles.ts          # Global CSS styles
│   └── theme.ts                 # Theme configuration
├── lib/                         # Library configurations
│   └── registry.tsx             # Styled Components SSR setup
├── e2e/                         # Playwright E2E tests
│   ├── match-display.spec.ts
│   ├── filtering.spec.ts
│   ├── responsive.spec.ts
│   └── match-status.spec.ts
├── media/                       # Design reference images
├── sports.json                  # Match data
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
├── jest.config.js               # Jest test configuration
├── next.config.js               # Next.js configuration
├── playwright.config.ts         # Playwright configuration
├── .eslintrc.json               # ESLint configuration
└── README.md                    # This file
```

## 🎨 Theme Configuration

The application uses a centralized theme for consistent styling:
- Colors (primary, secondary, status colors)
- Spacing (xs, sm, md, lg, xl)
- Border radius (sm, md, lg, full)
- Shadows (sm, md, lg)
- Breakpoints (mobile, tablet, desktop)
