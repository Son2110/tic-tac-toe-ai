import React, { useState, useEffect } from "react";
import Board from "./Board";
import GameInfo from "./GameInfo";
import { calculateWinner, isGameOver } from "../utils/gameLogic";
import { getAIMove, getPositionsEvaluated } from "../utils/ai";

/**
 * Main Game component that manages the entire TicTacToe game
 */
function Game() {
  // Game state
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [gameResult, setGameResult] = useState(null);
  const [difficulty, setDifficulty] = useState("easy");
  const [isAIThinking, setIsAIThinking] = useState(false);

  // Score tracking
  const [scores, setScores] = useState(() => {
    const saved = localStorage.getItem("ticTacToeScores");
    return saved ? JSON.parse(saved) : { player: 0, ai: 0, draws: 0 };
  });

  // Streak tracking
  const [currentStreak, setCurrentStreak] = useState(() => {
    const saved = localStorage.getItem("ticTacToeStreak");
    return saved ? JSON.parse(saved) : { type: null, count: 0 };
  });

  // AI performance metrics
  const [aiMetrics, setAiMetrics] = useState(null);

  // Save scores to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("ticTacToeScores", JSON.stringify(scores));
  }, [scores]);

  // Save streak to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("ticTacToeStreak", JSON.stringify(currentStreak));
  }, [currentStreak]);

  // Check for game end and update scores
  useEffect(() => {
    const result = calculateWinner(board);
    if (result) {
      setGameResult(result);
      updateScoresAndStreak(result.winner);
    }
  }, [board]);

  // Handle AI turn
  useEffect(() => {
    if (!isPlayerTurn && !gameResult && !isAIThinking) {
      makeAIMove();
    }
  }, [isPlayerTurn, gameResult, isAIThinking]);

  /**
   * Update scores and streak based on game result
   */
  const updateScoresAndStreak = (winner) => {
    setScores((prevScores) => {
      const newScores = { ...prevScores };

      if (winner === "X") {
        newScores.player += 1;
      } else if (winner === "O") {
        newScores.ai += 1;
      } else {
        newScores.draws += 1;
      }

      return newScores;
    });

    // Update streak
    setCurrentStreak((prevStreak) => {
      let newStreakType;
      if (winner === "X") newStreakType = "win";
      else if (winner === "O") newStreakType = "loss";
      else newStreakType = "draw";

      if (prevStreak.type === newStreakType) {
        return { type: newStreakType, count: prevStreak.count + 1 };
      } else {
        return { type: newStreakType, count: 1 };
      }
    });
  };

  /**
   * Handle AI move with thinking delay for better UX
   */
  const makeAIMove = async () => {
    setIsAIThinking(true);

    // Add a small delay to show AI is "thinking"
    const thinkingDelay = difficulty === "hard" ? 500 : 200;

    setTimeout(() => {
      const startTime = performance.now();
      const aiMove = getAIMove(board, difficulty);
      const endTime = performance.now();

      const thinkingTime = Math.round(endTime - startTime);
      const positionsEvaluated = getPositionsEvaluated();

      // Update AI metrics for hard mode
      if (difficulty === "hard") {
        setAiMetrics({
          positionsEvaluated,
          thinkingTime: thinkingTime + thinkingDelay, // Include UI delay
        });
      }

      if (aiMove !== -1) {
        const newBoard = [...board];
        newBoard[aiMove] = "O";
        setBoard(newBoard);
        setIsPlayerTurn(true);
      }

      setIsAIThinking(false);
    }, thinkingDelay);
  };

  /**
   * Handle player move
   */
  const handleSquareClick = (index) => {
    // Ignore clicks if game is over, square is occupied, not player's turn, or AI is thinking
    if (gameResult || board[index] || !isPlayerTurn || isAIThinking) {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = "X";
    setBoard(newBoard);
    setIsPlayerTurn(false);
  };

  /**
   * Start a new game
   */
  const handleNewGame = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setGameResult(null);
    setIsAIThinking(false);
    setAiMetrics(null);
  };

  /**
   * Change difficulty level
   */
  const handleDifficultyChange = (newDifficulty) => {
    setDifficulty(newDifficulty);
    // Start a new game when difficulty changes
    handleNewGame();
  };

  /**
   * Get current game status for display
   */
  const getGameStatus = () => {
    if (gameResult) {
      return {
        status: gameResult.winner === "Draw" ? "draw" : "won",
        winner: gameResult.winner,
        isPlayerTurn: false,
      };
    }

    return {
      status: "playing",
      winner: null,
      isPlayerTurn: isPlayerTurn && !isAIThinking,
    };
  };

  return (
    <div className="game">
      <div className="game-header">
        <h1>🎮 TicTacToe vs AI</h1>
        <p className="game-description">
          Challenge the AI! You are <strong>X</strong>, AI is <strong>O</strong>
        </p>
      </div>

      <div className="game-content">
        <div className="game-board-section">
          <Board
            board={board}
            handleClick={handleSquareClick}
            winningCombination={gameResult?.winningCombination}
            isGameOver={!!gameResult}
          />
        </div>

        <div className="game-info-section">
          <GameInfo
            gameStatus={getGameStatus()}
            scores={scores}
            currentStreak={currentStreak}
            difficulty={difficulty}
            onDifficultyChange={handleDifficultyChange}
            onNewGame={handleNewGame}
            aiMetrics={aiMetrics}
            isAIThinking={isAIThinking}
          />
        </div>
      </div>
    </div>
  );
}

export default Game;
