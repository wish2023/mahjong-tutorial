# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an interactive Singapore Mahjong learning web application built with vanilla HTML, CSS, and JavaScript. The application teaches users how to play Singapore Mahjong through progressive lessons, practice modes, and interactive tools.

## Development Commands

Since this is a pure client-side web application with no build system:

- **Run locally**: Open `index.html` directly in any modern web browser
- **Development**: Edit files and refresh browser to see changes
- **No build steps required**: All code runs directly in the browser
- **No dependencies**: Pure HTML/CSS/JavaScript with no external libraries

## Architecture and Code Structure

### Key Files
- `index.html` - Main HTML structure with all sections and navigation
- `styles.css` - Complete styling including responsive design and animations
- `script.js` - All JavaScript logic and interactivity
- `README.md` - Comprehensive documentation and usage guide

### JavaScript Architecture (`script.js`)

The application follows a modular event-driven architecture:

1. **Data Layer**:
   - `TILES` object defines all 148 mahjong tiles by category
   - `TILE_SYMBOLS` provides Unicode representations for visual display
   - Practice hands database for interactive learning

2. **Core Systems**:
   - Navigation system with section switching (`initializeNavigation()`)
   - Tile rendering engine (`renderAllTiles()`)
   - Hand validation logic for practice mode
   - Score calculation system
   - Interactive practice mode with randomized hands

3. **Key Functions**:
   - `generateRandomHand()` - Creates practice hands for testing
   - `isWinningHand()` - Validates mahjong winning conditions
   - `calculateScore()` - Implements Singapore Mahjong scoring
   - `renderTileGrid()` - Dynamic tile display system

### CSS Architecture (`styles.css`)

- **Responsive Grid Layout**: Uses CSS Grid and Flexbox
- **Component-based Styling**: Each section has isolated styles
- **Interactive Elements**: Hover effects and smooth transitions
- **Tile System**: Visual representation of mahjong tiles with Unicode

### HTML Structure (`index.html`)

- **Single Page Application**: All content in one file with section switching
- **Navigation Bar**: Links to different learning sections
- **Interactive Sections**:
  - Home/Learning Path
  - Tile Tutorial (148 tiles organized by category)
  - Winning Hands explanation
  - Practice Mode (20 randomized hands)
  - Gameplay guide
  - Scoring system with calculator

## Learning Application Flow

1. **Tiles Section**: Interactive display of all 148 Singapore Mahjong tiles
2. **Winning Hands**: Visual examples of Chow, Pong, Kong combinations
3. **Practice Mode**: 20 randomized hands to test recognition skills
4. **Gameplay**: Step-by-step game flow and special actions
5. **Scoring**: Fan system explanation with interactive calculator

## Browser Compatibility

Requires modern browser features:
- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- CSS Grid, Flexbox, ES6+ JavaScript
- Unicode emoji support for tile display

## Code Patterns

- **Event-driven interactions**: All user interactions handled via event listeners
- **Functional programming**: Pure functions for game logic and validation
- **Progressive enhancement**: Core functionality works without JavaScript, enhanced with interactivity
- **Responsive first**: Mobile-friendly design patterns throughout

## Singapore Mahjong Rules Implementation

The code implements specific Singapore Mahjong rules:
- 148-tile set (including bonus tiles)
- 4-4-4-4-2 winning structure requirement
- Fan-based scoring system (points double per fan)
- Special tiles: Flowers, Seasons, Animals
- Minimum fan requirements for winning

## Development Notes

- No transpilation or bundling - direct browser execution
- All assets embedded (no external images or fonts)
- Modular CSS with clear section separation
- Vanilla JavaScript with modern ES6+ features
- Interactive elements use CSS transforms for performance

# Notes
To get familiar with rules: https://www.singaporemahjong.com/rules/