# Brick Builder Puzzle Game

A web-based puzzle game where players place different shaped bricks to fill target patterns. Built with vanilla HTML, CSS, and JavaScript.

## Features

- **Grid-based gameplay**: 10x10 grid with target patterns to fill
- **Multiple brick shapes**: Various shapes including lines, squares, L-shapes, T-shapes, and more
- **Level progression**: Multiple levels with increasing difficulty
- **Score system**: Points based on moves and efficiency
- **Interactive UI**: Click to select bricks and place them on the board
- **Visual feedback**: Preview placement, color-coded bricks, and target highlighting
- **Responsive design**: Works on desktop and mobile devices

## How to Play

1. **Select a brick**: Click on a brick from the palette on the right
2. **Place the brick**: Click on the game board where you want to place it
3. **Fill the pattern**: Place bricks to completely fill the highlighted target pattern
4. **Win condition**: All target cells must be filled, and no non-target cells should be filled
5. **Score**: Try to use as few moves as possible for a higher score!

## Game Rules

- Bricks can only be placed on target cells (highlighted in yellow)
- Bricks cannot overlap with already placed bricks
- Bricks must fit entirely within the grid
- The goal is to fill all target cells using the available bricks

## Controls

- **Reset Level**: Restart the current level
- **Hint**: Get a helpful tip
- **Instructions**: View game instructions

## File Structure

```
brick-builder/
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── script.js       # Game logic and mechanics
└── README.md       # This file
```

## Technologies Used

- HTML5
- CSS3 (with Flexbox and Grid)
- Vanilla JavaScript (ES6+)
- No external dependencies

## Browser Compatibility

Works on all modern browsers that support:
- CSS Grid
- Flexbox
- ES6 JavaScript features

## Future Enhancements

- Brick rotation functionality
- More levels and difficulty options
- Save/load game progress
- Timer mode
- Leaderboard
- Sound effects and animations

## License

This project is open source and available for personal and educational use.

