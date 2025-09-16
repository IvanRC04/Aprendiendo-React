import { WINNER_COMBOS } from '../constants.js'

export const checkWinnerFrom = (board) => {
  const ROWS = 6
  const COLS = 7

  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const cell = board[row * COLS + col]
      if (!cell) continue

      // Horizontal
      if (col <= COLS - 4 &&
        cell === board[row * COLS + (col + 1)] &&
        cell === board[row * COLS + (col + 2)] &&
        cell === board[row * COLS + (col + 3)]
      ) return cell

      // Vertical
      if (row <= ROWS - 4 &&
        cell === board[(row + 1) * COLS + col] &&
        cell === board[(row + 2) * COLS + col] &&
        cell === board[(row + 3) * COLS + col]
      ) return cell

      // Diagonal derecha-abajo
      if (row <= ROWS - 4 && col <= COLS - 4 &&
        cell === board[(row + 1) * COLS + (col + 1)] &&
        cell === board[(row + 2) * COLS + (col + 2)] &&
        cell === board[(row + 3) * COLS + (col + 3)]
      ) return cell

      // Diagonal izquierda-abajo
      if (row <= ROWS - 4 && col >= 3 &&
        cell === board[(row + 1) * COLS + (col - 1)] &&
        cell === board[(row + 2) * COLS + (col - 2)] &&
        cell === board[(row + 3) * COLS + (col - 3)]
      ) return cell
    }
  }
  return null
}

export const checkEndGame = (newBoard) => {
  // revisamos si hay un empate
  // si no hay más espacios vacíos
  // en el tablero
  return newBoard.every((square) => square !== null)
}
