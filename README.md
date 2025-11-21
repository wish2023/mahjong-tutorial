# Learn Singapore Mahjong

An interactive web application to teach you how to play Singapore Mahjong through progressive lessons and hands-on practice.

## Features

### 1. Comprehensive Tile Tutorial
- Learn all 148 tiles in the Singapore Mahjong set
- Interactive tile display with hover effects
- Organized by categories:
  - **Suit Tiles**: Bamboo, Circles, Characters (1-9 each)
  - **Honor Tiles**: Wind tiles (East, South, West, North) and Dragon tiles (Red, Green, White)
  - **Bonus Tiles**: Flowers, Seasons, and Animal tiles

### 2. Winning Hand Combinations
- Understand the basic 4-4-4-4-2 structure
- Learn the three types of sets:
  - **Chow**: Three consecutive tiles of the same suit
  - **Pong**: Three identical tiles
  - **Kong**: Four identical tiles
- Visual examples of each set type

### 3. Interactive Practice Mode
- 20 randomized practice hands (mix of winning and non-winning hands)
- Test your ability to recognize valid winning hands
- Instant feedback with explanations
- Hint system to help you learn
- Score tracking to monitor your progress

### 4. Gameplay Basics
- Step-by-step game flow explanation
- Learn special actions: Chi, Pong, Kong, Hu
- Understand how to claim discarded tiles
- Comprehensive guide to playing a game

### 5. Scoring System
- Learn the Fan system (point multipliers)
- Examples of 1-fan, 2-fan, and 3+ fan hands
- Interactive score calculator
- Calculate scores based on:
  - Base score
  - Number of fans
  - Flower/Season bonuses

## How to Use

1. **Open `index.html`** in any modern web browser
2. **Start with the Home section** to see your learning path
3. **Progress through each section** using the navigation menu:
   - Tiles → Winning Hands → Practice → Gameplay → Scoring
4. **Click on tiles** for interactive effects
5. **Use Practice Mode** to test your knowledge

## Learning Path

### Beginner
1. Start with the **Tiles** section to familiarize yourself with all tile types
2. Move to **Winning Hands** to understand the basic structure
3. Try the **Practice Mode** to test recognition skills

### Intermediate
1. Study the **Gameplay** section to understand game flow
2. Practice identifying different types of sets
3. Learn special actions and when to use them

### Advanced
1. Master the **Scoring System** to calculate points
2. Understand different fan combinations
3. Practice with increasingly complex hands

## Technical Details

- **Pure HTML/CSS/JavaScript** - No frameworks or dependencies required
- **Modular ES6 Architecture** - Clean, maintainable code structure
- **Responsive design** - Works on desktop, tablet, and mobile
- **Smooth animations** - Modern CSS transitions and effects
- **Interactive elements** - Clickable tiles with hover effects

## File Structure

```
/new_project/
  ├── index.html           # Main HTML entry point
  ├── src/
  │   ├── app.js          # Main application coordinator
  │   ├── components/
  │   │   ├── TileRenderer.js       # Tile rendering component
  │   │   └── NavigationManager.js  # Section navigation
  │   ├── modules/
  │   │   ├── practice/
  │   │   │   └── PracticeModeManager.js  # Practice mode logic
  │   │   └── scoring/
  │   │       └── ScoreCalculator.js      # Scoring system
  │   ├── utils/
  │   │   └── HandValidator.js      # Hand validation logic
  │   ├── data/
  │   │   └── tiles.js             # Tile data and utilities
  │   └── styles/
  │       ├── main.css             # Main CSS entry point
  │       ├── base.css             # Base styles
  │       ├── navigation.css       # Navigation styling
  │       ├── tiles.css            # Tile-specific styles
  │       ├── home.css             # Home section styles
  │       ├── practice.css         # Practice mode styles
  │       ├── scoring.css          # Scoring section styles
  │       ├── gameplay.css         # Gameplay styles
  │       └── responsive.css       # Responsive design
  └── README.md          # This file
```

## Browser Compatibility

Works best in modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Key Concepts Covered

### Winning Hand Requirements
- Minimum 14 tiles (13 tiles + 1 drawn)
- 4 sets + 1 pair structure
- Minimum fan requirement (usually 1 fan)

### Set Types
- **Chow**: Sequence of 3 consecutive tiles (same suit)
- **Pong**: 3 identical tiles
- **Kong**: 4 identical tiles
- **Eye (Pair)**: 2 identical tiles

### Scoring
- Points double for each fan
- Base score × 2^(number of fans)
- Additional bonuses for flowers and special combinations

## Tips for Learning

1. **Start slow** - Master tile recognition before moving to hand evaluation
2. **Use hints** - Don't be afraid to use the hint button in practice mode
3. **Repeat practice** - Go through multiple practice sessions
4. **Understand patterns** - Look for common winning patterns
5. **Study scoring** - Understanding fans helps you play better

## Future Enhancements

Potential features that could be added:
- Full game simulator with AI opponents
- More practice hand variations
- Sound effects and music
- Multiplayer mode
- Achievement system
- Hand history replay
- Advanced strategy guide
- Regional variant rules (Hong Kong, Japanese, etc.)

## Credits

Based on Singapore Mahjong rules from [singaporemahjong.com](https://www.singaporemahjong.com/rules/)

## License

Free to use for educational purposes.

---

Enjoy learning Mahjong! Practice regularly and you'll be playing confidently in no time.