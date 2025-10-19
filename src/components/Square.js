function Square({ value, handleClick, isWinning, isDisabled }) {
  const className = `square ${isWinning ? "winning" : ""} ${
    isDisabled ? "disabled" : ""
  }`;

  return (
    <button className={className} onClick={handleClick} disabled={isDisabled}>
      {value}
    </button>
  );
}

export default Square;
