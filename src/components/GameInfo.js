import React from "react";

/**
 * GameInfo component displays game status, scores, and controls
 */
function GameInfo({
  gameStatus,
  scores,
  currentStreak,
  difficulty,
  onDifficultyChange,
  onNewGame,
  aiMetrics,
  isAIThinking,
}) {
  const getStatusMessage = () => {
    if (isAIThinking) {
      return "🤖 AI is thinking...";
    }

    switch (gameStatus.status) {
      case "playing":
        return gameStatus.isPlayerTurn ? "Your turn" : "AI's turn";
      case "won":
        return gameStatus.winner === "X" ? "🎉 You won!" : "🤖 AI won!";
      case "draw":
        return "🤝 It's a draw!";
      default:
        return "Click a square to start";
    }
  };

  const getStreakMessage = () => {
    if (currentStreak.count > 1) {
      return `🔥 ${currentStreak.type} streak: ${currentStreak.count}`;
    }
    return null;
  };

  return (
    <div className="game-info">
      <div className="status-section">
        <h2 className="game-status">{getStatusMessage()}</h2>
        {getStreakMessage() && <p className="streak">{getStreakMessage()}</p>}
      </div>

      <div className="controls-section">
        <div className="difficulty-controls">
          <label htmlFor="difficulty">AI Difficulty:</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => onDifficultyChange(e.target.value)}
            disabled={gameStatus.status === "playing"}
          >
            <option value="easy">Easy</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <button className="new-game-btn" onClick={onNewGame}>
          New Game
        </button>
      </div>

      <div className="scores-section">
        <h3>Scores</h3>
        <div className="score-grid">
          <div className="score-item">
            <span className="score-label">You:</span>
            <span className="score-value">{scores.player}</span>
          </div>
          <div className="score-item">
            <span className="score-label">AI:</span>
            <span className="score-value">{scores.ai}</span>
          </div>
          <div className="score-item">
            <span className="score-label">Draws:</span>
            <span className="score-value">{scores.draws}</span>
          </div>
        </div>
      </div>

      {difficulty === "hard" && aiMetrics && (
        <div className="ai-metrics">
          <h4>AI Performance</h4>
          <p>Positions evaluated: {aiMetrics.positionsEvaluated}</p>
          <p>Thinking time: {aiMetrics.thinkingTime}ms</p>
        </div>
      )}
    </div>
  );
}

export default GameInfo;
