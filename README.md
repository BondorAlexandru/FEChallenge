# Live Score - Frontend Coding Challenge

A responsive live-score website built with Next.js, TypeScript, React, and Styled Components. This application displays real-time sports match data with filtering capabilities and a modern, user-friendly interface.

## 📚 Documentation

- **[IMPROVEMENTS.md](./IMPROVEMENTS.md)** - 🌟 **Latest code improvements and optimizations**
- **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - Detailed project structure and organization
- **[CODE_QUALITY.md](./CODE_QUALITY.md)** - Architecture, best practices, and code standards
- **[CODE_REVIEW_SUMMARY.md](./CODE_REVIEW_SUMMARY.md)** - Comprehensive code review and improvements
- **[INTERVIEW_READY.md](./INTERVIEW_READY.md)** - Executive summary for interviewers
- **[QUICK_START.md](./QUICK_START.md)** - Quick reference for developers
- **[TESTING.md](./TESTING.md)** - Testing guide and strategy
- **[CIRCULAR_PROGRESS.md](./CIRCULAR_PROGRESS.md)** - Circular progress indicator feature
- **[DESIGN_UPDATES.md](./DESIGN_UPDATES.md)** - Design implementation details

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
- **Testing**: Playwright (E2E Testing)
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

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build

Build the application for production:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## 🧪 Testing

The project uses Playwright for end-to-end testing.

### Run Tests (Console Output Only)
```bash
npm test                # All browsers, console output
npm run test:chromium   # Chrome only (faster)
npm run test:ui         # Interactive UI mode
npm run test:headed     # Watch tests run in browser
```

### Generate HTML Report (Optional)
```bash
npm run test:html       # Generates HTML report
npm run test:report     # Opens report in browser
```

**Note:** By default, tests only show console output. HTML reports are not automatically generated to keep your workspace clean.

### Test Coverage

The project includes comprehensive E2E tests for:
- **Match Display**: Rendering of match cards, team names, scores, and metadata
- **Filtering**: All filter types (ALL, RESULT, LIVE, UPCOMING)
- **Responsive Design**: Desktop, tablet, and mobile layouts
- **Match Status**: Display of different match states (FT, VS, LIVE, HT)
- **User Interactions**: Filter clicks, state changes, and UI updates
- **Cross-browser**: Tests run on Chromium, Firefox, WebKit, and mobile browsers

## 📁 Project Structure

```
FEChallenge/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with font and styles
│   └── page.tsx             # Main page component
├── components/              # React components
│   ├── MatchCard.tsx       # Individual match display card
│   ├── FilterTabs.tsx      # Filter navigation tabs
│   └── MatchList.tsx       # Main list component with filtering
├── types/                   # TypeScript type definitions
│   └── match.ts            # Match data types
├── utils/                   # Utility functions
│   └── filters.ts          # Filtering logic
├── styles/                  # Styled components configuration
│   ├── GlobalStyles.ts     # Global CSS styles
│   └── theme.ts            # Theme configuration
├── lib/                     # Library configurations
│   └── registry.tsx        # Styled Components SSR setup
├── e2e/                     # Playwright E2E tests
│   ├── match-display.spec.ts
│   ├── filtering.spec.ts
│   ├── responsive.spec.ts
│   └── match-status.spec.ts
├── media/                   # Design reference images
├── sports.json             # Match data
├── package.json            # Project dependencies
├── tsconfig.json           # TypeScript configuration
├── next.config.js          # Next.js configuration
├── playwright.config.ts    # Playwright configuration
└── README.md               # This file
```

## 🎨 Design Implementation

The application replicates the designs provided in the `/media` folder:
- **Live FT@2x.png**: Full-time match display
- **Live@2x.png**: Live match with active indicators
- **Prematch@2x.png**: Upcoming match display
- **Prematch cancelled@2x.png**: Cancelled match display

### Visual Features

- **Live Matches**: Green badge with pulsing indicator and minute display (e.g., "45+")
- **Finished Matches**: Gray "FT" badge
- **Halftime**: "HT" badge with half-circle indicator
- **Upcoming Matches**: Orange "VS" badge with dashes instead of scores
- **Cancelled**: Gray "CANCELLED" badge

## 📊 Data Structure

The application uses `sports.json` which contains match data with the following structure:

```typescript
{
  id: string;              // Unique identifier
  name: string;            // Match name (teams)
  competition: string;     // Competition name
  country: string;         // Country where match takes place
  timestamp: number;       // Unix timestamp
  status: {
    type: 'finished' | 'inprogress' | 'notstarted'
  };
  homeTeam: {
    name: string;
    // ... other team details
  };
  awayTeam: {
    name: string;
    // ... other team details
  };
  homeScore: {
    current: number;
  };
  awayScore: {
    current: number;
  };
  liveStatus: string;      // 'FT', 'HT', '-', 'Cancelled', or minute
}
```

## 🎯 Key Requirements Met

✅ Built with Next.js, TypeScript, and React  
✅ Styled with Styled Components  
✅ Responsive design (mobile, tablet, desktop)  
✅ Filter functionality with match counts  
✅ Live indicators for in-progress matches  
✅ All match states implemented (LIVE, FT, HT, VS, CANCELLED)  
✅ Barlow font from Google Fonts  
✅ Comprehensive test suite  
✅ Clean, maintainable code structure  

## 🔍 Code Quality

The project follows best practices:
- **TypeScript**: Full type safety across the application
- **Component Organization**: Logical separation of concerns
- **Styled Components**: Scoped styling with theme support
- **Responsive Design**: Mobile-first approach with breakpoints
- **Testing**: Unit tests for components and utilities
- **Performance**: Memoization for expensive operations
- **Accessibility**: Semantic HTML and proper ARIA attributes

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## 🎨 Theme Configuration

The application uses a centralized theme for consistent styling:
- Colors (primary, secondary, status colors)
- Spacing (xs, sm, md, lg, xl)
- Border radius (sm, md, lg, full)
- Shadows (sm, md, lg)
- Breakpoints (mobile, tablet, desktop)

## 🐛 Troubleshooting

### Build Errors

If you encounter build errors, try:
```bash
rm -rf node_modules .next
npm install
npm run dev
```

### TypeScript Errors

Ensure your TypeScript version matches the project requirements:
```bash
npm install typescript@^5.3.3
```

### Styled Components SSR Issues

The project uses a custom registry for Styled Components SSR. If styles aren't loading:
1. Check that `lib/registry.tsx` is properly imported in `app/layout.tsx`
2. Clear the `.next` cache and rebuild

## 📄 License

This project is part of a coding challenge assessment.

## 👤 Author

Frontend Coding Challenge Submission

---

**Note**: This project uses the sports.json data file as a static data source. In a production environment, this would be replaced with real-time API calls to a live sports data provider.
