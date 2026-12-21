// Estado de una partida: eliminación, historial (para el futuro "deshacer"),
// reinicio y estado de victoria o derrota. Sin DOM.
import { clonePieces, pieceIdAt } from './grid.js?v=a95e376';
import { initialState } from './level.js?v=a95e376';
import { matchesTarget, removePiece } from './rules.js?v=a95e376';
import { isSolvable } from './solver.js?v=a95e376';

export const STATUS = Object.freeze({ PLAYING: 'playing', WON: 'won', LOST: 'lost' });

export class Game {
  constructor(level) {
    this.level = level;
    this.restart();
  }

  /**
   * Vuelve al estado inicial y vacía el historial. En la interfaz es un comportamiento
   * de desarrollo: desde la interfaz, reiniciar pide un anuncio recompensado (D-09).
   */
  restart() {
    this.state = initialState(this.level);
    this.history = [];
    // Piezas protegidas (habilidad Protección): no se pueden eliminar en todo el intento.
    // Se conservan al deshacer; reiniciar las quita.
    this.protected = new Set();
    this.removed = [];
    this.moves = 0;
    this.status = this.#evaluate();
  }

  get pieces() {
    return this.state.pieces;
  }

  pieceAt(x, y) {
    return pieceIdAt(this.state, x, y);
  }

  /**
   * Elimina la pieza indicada y aplica la gravedad.
   * Antes guarda una instantánea completa (posiciones previas a la caída incluidas).
   * @returns {{ removed: string, falls: Record<string, number>, status: string } | null}
   *          null si la partida no está en juego o la pieza no existe.
   */
  remove(pieceId) {
    if (this.status !== STATUS.PLAYING) return null;
    if (!this.state.pieces.some((p) => p.id === pieceId)) return null;
    if (this.protected.has(pieceId)) return null;
    this.history.push(this.snapshot());
    const { state, falls } = removePiece(this.state, pieceId);
    this.state = state;
    this.removed.push(pieceId);
    this.moves += 1;
    this.status = this.#evaluate();
    return { removed: pieceId, falls, status: this.status };
  }

  snapshot() {
    return {
      pieces: clonePieces(this.state.pieces),
      removed: [...this.removed],
      moves: this.moves,
      status: this.status,
    };
  }

  /**
   * Restaura el estado anterior al último movimiento (también desde una derrota). Base
   * técnica del botón «deshacer» de la interfaz, que pide un anuncio recompensado (D-09).
   */
  undo() {
    const previous = this.history.pop();
    if (!previous) return false;
    this.state = { ...this.state, pieces: clonePieces(previous.pieces) };
    this.removed = [...previous.removed];
    this.moves = previous.moves;
    // Las protecciones se conservan: el estado se recalcula teniéndolas en cuenta.
    this.status = this.protected.size ? this.#evaluate() : previous.status;
    return true;
  }

  isProtected(pieceId) {
    return this.protected.has(pieceId);
  }

  /** Protege una pieza del tablero. false si no está en juego, no existe o ya estaba protegida. */
  protect(pieceId) {
    if (this.status !== STATUS.PLAYING || this.protected.has(pieceId)) return false;
    if (!this.state.pieces.some((p) => p.id === pieceId)) return false;
    this.protected.add(pieceId);
    this.status = this.#evaluate();
    return true;
  }

  #evaluate() {
    if (matchesTarget(this.state, this.level.target)) return STATUS.WON;
    const required = this.protected.size ? this.protected : null;
    return isSolvable(this.state, this.level.target, required) ? STATUS.PLAYING : STATUS.LOST;
  }
}
