# TicTacToe vs AI

An interactive TicTacToe game built with React featuring AI opponents with multiple difficulty levels. This project implements the minimax algorithm for optimal AI play and includes comprehensive game statistics and performance metrics.

## Features

### Core Gameplay
- ✅ Complete TicTacToe game with proper win/draw detection
- ✅ Clean, responsive UI that works on desktop and mobile
- ✅ New Game button to reset the board
- ✅ Clear indication of whose turn it is (player vs AI)
- ✅ Visual highlight of winning combination with animations

### AI Implementation
- **Easy Mode**: Random valid moves with occasional strategic blocking (30% chance)
- **Hard Mode**: Full minimax implementation that's unbeatable (worst case: draw)
- Console logging of move evaluations and AI decision process

### Game Features
- **Score Tracking**: Wins/losses/draws across multiple games with persistence
- **Streak Tracking**: Current win/loss/draw streak display
- **Performance Metrics**: 
  - Number of positions evaluated (Hard mode)
  - AI "thinking time" in milliseconds
  - Real-time metrics display

### Technical Features
- **Clean Architecture**: Separated game logic from UI components
- **Modular Design**: AI logic in dedicated modules
- **React Hooks**: Proper use of useState, useEffect
- **Local Storage**: Score and streak persistence
- **Responsive Design**: Mobile-friendly interface

## 📁 Project Structure

```
src/
├── App.js              # Main app component
├── App.css             # Global styles
├── components/
│   ├── Game.js         # Main game logic and state management
│   ├── Board.js        # Game board component
│   ├── Square.js       # Individual square component
│   └── GameInfo.js     # Score, status, and controls
└── utils/
    ├── gameLogic.js    # Win checking, game state utilities
    └── ai.js           # AI algorithms (easy/hard modes)
```

## How to Play

1. **Start a Game**: The game begins automatically with you (X) going first
2. **Make Your Move**: Click any empty square to place your X
3. **AI Response**: The AI will automatically make its move (O)
4. **Win Conditions**: Get three in a row (horizontally, vertically, or diagonally)
5. **Game Over**: Win, lose, or draw - then start a new game!

## AI Difficulty Levels

### Easy Mode
- Makes random moves most of the time (70%)
- Occasionally makes smart moves like blocking or winning (30%)
- Designed to be beatable and fun for casual play
- Good for beginners or when you want to win sometimes

### Hard Mode
- Uses the minimax algorithm for optimal play
- Evaluates all possible game states to find the best move
- **Unbeatable** - you can only draw or lose
- Shows performance metrics:
  - Positions evaluated per move
  - Thinking time in milliseconds
  - Move evaluation scores in console

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tic-tac-toe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Algorithm Explanation

### Minimax Algorithm (Hard Mode)

The minimax algorithm is a recursive decision-making algorithm used in game theory. Here's how it works in our TicTacToe implementation:

1. **Evaluation**: The algorithm evaluates each possible game state
2. **Scoring**: 
   - AI win: +10 points (minus depth for quicker wins)
   - Player win: -10 points (plus depth to delay losses)
   - Draw: 0 points
3. **Recursion**: It simulates all possible future moves for both players
4. **Optimization**: Chooses the move that maximizes AI's chances while minimizing player's chances

### Performance Metrics

- **Positions Evaluated**: Shows how many game states the AI considered
- **Thinking Time**: Actual computation time for the AI decision
- **Move Scores**: Console logs show the evaluation score for each possible move

## Customization

### Styling
- Modify `src/App.css` for visual changes
- Responsive design breakpoints at 768px and 480px
- CSS animations for winning combinations

### AI Behavior
- Adjust Easy mode randomness in `src/utils/ai.js`
- Modify minimax scoring in the `minimax` function
- Add new difficulty levels by extending the AI module

### Game Rules
- Winning combinations defined in `src/utils/gameLogic.js`
- Easy to modify for different board sizes or rules

