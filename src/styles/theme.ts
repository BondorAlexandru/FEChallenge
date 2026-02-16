/**
 * Theme configuration for the application
 * Centralizes all design tokens for consistency
 */
export const theme = {
  colors: {
    // Primary colors
    primary: '#00FF00', // Bright green - used for active states and success
    
    // Background colors  
    background: '#1A1A1A', // Dark grey - main app background
    cardBackground: '#4A4A4A', // Medium grey - card background
    
    // Text colors
    text: '#FFFFFF', // White - primary text
    textSecondary: '#B8B8B8', // Light grey - secondary text
    textTertiary: '#6A6A6A', // Darker grey - tertiary text
    textInverted: '#000000', // Black - for text on bright backgrounds
    
    // Border colors
    border: '#3A3A3A', // Dark border - default borders
    borderLight: '#6A6A6A', // Lighter border - circle backgrounds
    
    // Status colors
    statusLive: '#FFD700', // Yellow/gold - live matches
    statusEnded: '#00FF00', // Bright green - finished matches
    statusCancelled: '#FF6B9D', // Pink/red - cancelled matches
    statusUpcoming: '#B8B8B8', // Light grey - upcoming matches
    
    // UI element colors
    inactive: '#2A2A2A', // Inactive background for hover states
    circleBackground: '#6A6A6A', // Circle background color
    circleProgress: '#00FF00', // Circle progress color
  },
  
  spacing: {
    xs: '8px',
    sm: '12px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    full: '50%',
  },
  
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
  },
  
  shadows: {
    sm: '0 2px 4px rgba(0, 0, 0, 0.1)',
    md: '0 4px 8px rgba(0, 0, 0, 0.2)',
    lg: '0 8px 16px rgba(0, 0, 0, 0.3)',
  },
  
  transitions: {
    fast: '0.2s ease',
    normal: '0.3s ease',
    slow: '0.4s ease',
  },
};

export type Theme = typeof theme;
