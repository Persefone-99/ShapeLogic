// Cálculo del tamaño de una cuadrícula para que quepa en el espacio disponible.
export function fitGrid(availWidth, availHeight, cols, rows, maxCell = 96) {
  const cell = Math.max(8, Math.floor(Math.min(availWidth / cols, availHeight / rows, maxCell)));
  return { cell, width: cell * cols, height: cell * rows };
}
