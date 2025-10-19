import Square from "./Square";

function Board({ board, handleClick, winningCombination, isGameOver }) {
  const renderSquare = (index) => {
    const isWinning = winningCombination && winningCombination.includes(index);
    const isDisabled = isGameOver || board[index] !== null;

    return (
      <Square
        key={index}
        value={board[index]}
        handleClick={() => handleClick(index)}
        isWinning={isWinning}
        isDisabled={isDisabled}
      />
    );
  };

  return (
    <div id="board">
      <div className="row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      <div className="row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      <div className="row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </div>
  );
}

export default Board;
