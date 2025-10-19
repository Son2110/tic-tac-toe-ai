/**
 * Game logic utilities for TicTacToe
 */

/**
 * Check if there's a winner on the board
 * @param {Array} board - Current board state
 * @returns {Object|null} - Winner info or null
 */
export const calculateWinner = (board) => {
  const winningCombinations = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6], // Diagonal top-right to bottom-left
  ];

  for (const combination of winningCombinations) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return {
        winner: board[a],
        winningCombination: combination,
      };
    }
  }

  // Check for draw
  if (!board.includes(null)) {
    return {
      winner: "Draw",
      winningCombination: null,
    };
  }

  return null;
};

/**
 * Get all available moves on the board
 * @param {Array} board - Current board state
 * @returns {Array} - Array of available move indices
 */
export const getAvailableMoves = (board) => {
  return board
    .map((cell, index) => (cell === null ? index : null))
    .filter((move) => move !== null);
};

/**
 * Check if the game is over
 * @param {Array} board - Current board state
 * @returns {boolean} - True if game is over
 */
export const isGameOver = (board) => {
  return calculateWinner(board) !== null;
};

/**
 * Make a move on the board
 * @param {Array} board - Current board state
 * @param {number} index - Index to make the move
 * @param {string} player - Player symbol ('X' or 'O')
 * @returns {Array} - New board state
 */
export const makeMove = (board, index, player) => {
  if (board[index] !== null) {
    throw new Error("Invalid move: square already occupied");
  }
  const newBoard = [...board];
  newBoard[index] = player;
  return newBoard;
};
