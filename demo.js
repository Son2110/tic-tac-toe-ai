#!/usr/bin/env node

/**
 * Demo script to showcase TicTacToe AI features
 * Run this to see the AI algorithms in action
 */

const { getAIMove, getEasyAIMove, getHardAIMove } = require("./src/utils/ai");
const { calculateWinner } = require("./src/utils/gameLogic");

// Demo board states
const demoBoards = {
  empty: Array(9).fill(null),
  winnable: ["X", "X", null, null, "O", null, null, null, "O"], // X can win at position 2
  blockable: ["O", "O", null, "X", null, null, null, null, "X"], // AI should block at position 2
  complex: ["X", null, "O", null, "X", null, "O", null, null], // Complex position
};

console.log("🎮 TicTacToe AI Demo\n");

// Test Easy AI
console.log("🟢 EASY AI TEST");
console.log("Board state:", demoBoards.blockable);
console.log("Easy AI move:", getEasyAIMove(demoBoards.blockable));
console.log("(Easy AI might not always block)\n");

// Test Hard AI
console.log("🔴 HARD AI TEST");
console.log("Board state:", demoBoards.winnable);
console.log("Hard AI analyzing...");
const hardMove = getHardAIMove(demoBoards.winnable);
console.log("Hard AI move:", hardMove);
console.log("(Hard AI should find optimal move)\n");

console.log("Demo complete! Start the app to play interactively.");
