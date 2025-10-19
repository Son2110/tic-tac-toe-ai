import { calculateWinner, getAvailableMoves } from "./gameLogic";

/**
 * AI module with different difficulty levels
 */

let positionsEvaluated = 0;

/**
 * Reset positions evaluated counter
 */
export const resetPositionsEvaluated = () => {
  positionsEvaluated = 0;
};

/**
 * Get positions evaluated counter
 */
export const getPositionsEvaluated = () => positionsEvaluated;

/**
 * Easy AI - Makes random moves with occasional blocking
 * @param {Array} board - Current board state
 * @returns {number} - Move index
 */
export const getEasyAIMove = (board) => {
  const availableMoves = getAvailableMoves(board);

  // 30% chance to make a smart move (block or win)
  if (Math.random() < 0.3) {
    // Check if AI can win
    const winMove = findWinningMove(board, "O");
    if (winMove !== -1) return winMove;

    // Check if AI should block player
    const blockMove = findWinningMove(board, "X");
    if (blockMove !== -1) return blockMove;
  }

  // Otherwise make random move
  return availableMoves[Math.floor(Math.random() * availableMoves.length)];
};

/**
 * Hard AI - Uses minimax algorithm for optimal play
 * @param {Array} board - Current board state
 * @returns {number} - Move index
 */
export const getHardAIMove = (board) => {
  resetPositionsEvaluated();
  const startTime = performance.now();

  let bestScore = -Infinity;
  let bestMove = -1;

  const availableMoves = getAvailableMoves(board);

  console.log("🤖 AI evaluating moves...");

  for (const move of availableMoves) {
    const newBoard = [...board];
    newBoard[move] = "O";

    const score = minimax(newBoard, 0, false);
    console.log(`Move ${move}: Score ${score}`);

    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  const endTime = performance.now();
  const thinkingTime = Math.round(endTime - startTime);

  console.log(`🎯 Best move: ${bestMove} (Score: ${bestScore})`);
  console.log(`⚡ Thinking time: ${thinkingTime}ms`);
  console.log(`📊 Positions evaluated: ${positionsEvaluated}`);

  return bestMove;
};

/**
 * Minimax algorithm implementation
 * @param {Array} board - Current board state
 * @param {number} depth - Current depth in the game tree
 * @param {boolean} isMaximizing - True if maximizing player (AI), false if minimizing (human)
 * @returns {number} - Score of the position
 */
const minimax = (board, depth, isMaximizing) => {
  positionsEvaluated++;

  const result = calculateWinner(board);

  // Terminal states
  if (result) {
    if (result.winner === "O") return 10 - depth; // AI wins
    if (result.winner === "X") return depth - 10; // Human wins
    return 0; // Draw
  }

  if (isMaximizing) {
    // AI's turn - maximize score
    let maxScore = -Infinity;
    const availableMoves = getAvailableMoves(board);

    for (const move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = "O";
      const score = minimax(newBoard, depth + 1, false);
      maxScore = Math.max(score, maxScore);
    }

    return maxScore;
  } else {
    // Human's turn - minimize score
    let minScore = Infinity;
    const availableMoves = getAvailableMoves(board);

    for (const move of availableMoves) {
      const newBoard = [...board];
      newBoard[move] = "X";
      const score = minimax(newBoard, depth + 1, true);
      minScore = Math.min(score, minScore);
    }

    return minScore;
  }
};

/**
 * Find winning move for a player
 * @param {Array} board - Current board state
 * @param {string} player - Player symbol ('X' or 'O')
 * @returns {number} - Winning move index or -1 if none
 */
const findWinningMove = (board, player) => {
  const availableMoves = getAvailableMoves(board);

  for (const move of availableMoves) {
    const testBoard = [...board];
    testBoard[move] = player;

    const result = calculateWinner(testBoard);
    if (result && result.winner === player) {
      return move;
    }
  }

  return -1;
};

/**
 * Get AI move based on difficulty
 * @param {Array} board - Current board state
 * @param {string} difficulty - 'easy' or 'hard'
 * @returns {number} - Move index
 */
export const getAIMove = (board, difficulty) => {
  switch (difficulty) {
    case "easy":
      return getEasyAIMove(board);
    case "hard":
      return getHardAIMove(board);
    default:
      return getEasyAIMove(board);
  }
};
