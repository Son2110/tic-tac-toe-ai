import { render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/react";
import App from "./App";

test("renders TicTacToe game", () => {
  render(<App />);
  const gameTitle = screen.getByText(/TicTacToe vs AI/i);
  expect(gameTitle).toBeInTheDocument();
});

test("renders game board with 9 squares", () => {
  render(<App />);
  const squares = screen.getAllByRole("button");
  // 9 squares + 1 new game button + 1 difficulty select
  expect(squares.length).toBeGreaterThanOrEqual(9);
});

test("player can make a move", () => {
  render(<App />);
  const squares = screen.getAllByRole("button");
  const firstSquare = squares[0];

  fireEvent.click(firstSquare);
  // After player move, the square should contain 'X'
  expect(firstSquare).toHaveTextContent("X");
});
