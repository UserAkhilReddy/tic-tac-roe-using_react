import { WINNING_COMBINATIONS } from "./winning-combinations";

export function checkWinner(board) {
  for (const combination of WINNING_COMBINATIONS) {
    const first = board[combination[0].row][combination[0].column];
    const second = board[combination[1].row][combination[1].column];
    const third = board[combination[2].row][combination[2].column];

    if (first && first === second && first === third) {
      return first;
    }
  }

  return null;
}
