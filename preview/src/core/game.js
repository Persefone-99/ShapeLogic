// Estado de una partida: eliminación, historial (para el futuro "deshacer"),
// reinicio y estado de victoria o derrota. Sin DOM.
import { clonePieces, pieceIdAt } from './grid.js?v=09a9a81';
import { initialState } from './level.js?v=09a9a81';
import { lockedIds, matchesTarget, removalGroup, removePiece } from './rules.js?v=09a9a81';
import { isSolvable } from './solver.js?v=09a9a81';

export const STATUS = Object.freeze({ PLAYING: 'playing', WON: 'won', LOST: 'lost' });

export class Game {
  constructor(level) {
    this.level = level;
    this.restart();
  }

  /**
   * Vuelve al estado inicial y vacía el historial (y las protecciones). Desde la interfaz,
   * reiniciar es gratuito (D-28).
   */
  restart() {
    this.state = initialState(this.level);
    this.history = [];
    // Piezas protegidas (habilidad Protección): no se pueden eliminar en todo el intento.
    // Se conservan al deshacer; reiniciar las quita.
    this.protected = new Set();
    this.removed = [];
    this.moves = 0;
    // Veces que se ha deshecho en este intento (estrellas, R3.1). Reiniciar empieza de cero.
    this.undos = 0;
    this.status = this.#evaluate();
  }

  get pieces() {
    return this.state.pieces;
  }

  pieceAt(x, y) {
    return pieceIdAt(this.state, x, y);
  }

  /**
   * Elimina la pieza indicada (con su pareja vinculada, a la vez) y aplica la gravedad.
   * Antes guarda una instantánea completa (posiciones previas a la caída incluidas).
   * @returns {{ removed: string, group: string[], falls: Record<string, number>, status: string } | null}
   *          null si la partida no está en juego, la pieza no existe o no se puede eliminar
   *          (fija, protegida o vinculada a una protegida).
   */
  remove(pieceId) {
    if (this.status !== STATUS.PLAYING) return null;
    if (!this.state.pieces.some((p) => p.id === pieceId)) return null;
    if (this.isLocked(pieceId)) return null;
    this.history.push(this.snapshot());
    const group = removalGroup(this.state, pieceId);
    const { state, falls } = removePiece(this.state, pieceId);
    this.state = state;
    this.removed.push(pieceId);
    this.moves += 1;
    this.status = this.#evaluate();
    return { removed: pieceId, group, falls, status: this.status };
  }

  /** Grupo que desaparece al eliminar la pieza: ella y su pareja vinculada (si sigue). */
  groupOf(pieceId) {
    return removalGroup(this.state, pieceId);
  }

  /** ¿Es una pieza fija (anclada)? */
  isFixed(pieceId) {
    return Boolean(this.state.pieces.find((p) => p.id === pieceId)?.fixed);
  }

  /** ¿No se puede eliminar? (fija, protegida o vinculada a una protegida) */
  isLocked(pieceId) {
    return lockedIds(this.state, this.protected).has(pieceId);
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
    this.undos += 1;
    return true;
  }

  /** ¿Está protegida, directamente o por estar vinculada a una pieza protegida? */
  isProtected(pieceId) {
    const piece = this.state.pieces.find((p) => p.id === pieceId);
    return Boolean(piece) && (this.protected.has(pieceId) || (Boolean(piece.link) && this.protected.has(piece.link)));
  }

  /** Piezas del tablero protegidas directa o indirectamente (para dibujar los escudos). */
  protectedIds() {
    return this.state.pieces.filter((p) => this.isProtected(p.id)).map((p) => p.id);
  }

  /**
   * Protege una pieza del tablero. false si no está en juego, no existe o ya no se puede
   * eliminar (fija, o protegida directa o indirectamente): así nunca se gasta una carga en vano.
   */
  protect(pieceId) {
    if (this.status !== STATUS.PLAYING || !this.state.pieces.some((p) => p.id === pieceId)) return false;
    if (this.isLocked(pieceId)) return false;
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
