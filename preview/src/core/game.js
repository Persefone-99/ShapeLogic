// Estado de una partida: eliminación, historial (para el futuro "deshacer"),
// reinicio y estado de victoria o derrota. Sin DOM.
//
// Figura evolutiva (R3.3): si el nivel tiene `targets` (varias figuras en orden), la partida
// avanza de etapa al formar la figura actual, sin reiniciar ni añadir piezas, y se gana al
// formar la última. La derrota se declara cuando la figura actual ya no se puede formar: las
// figuras completadas cuentan aunque después no se pueda seguir.
import { clonePieces, pieceIdAt } from './grid.js?v=f0314c3';
import { initialState } from './level.js?v=f0314c3';
import { lockedIds, matchesTarget, removalGroup, removePiece } from './rules.js?v=f0314c3';
import { isSolvable, solveSequence } from './solver.js?v=f0314c3';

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
    // Figura evolutiva: etapa actual (figuras ya formadas). Reiniciar vuelve a la primera.
    this.stage = 0;
    this.status = this.#evaluate();
  }

  /** Figura que hay que formar ahora (la única, salvo en la figura evolutiva). */
  get target() {
    const targets = this.level.targets;
    return targets ? targets[Math.min(this.stage, targets.length - 1)] : this.level.target;
  }

  /** Número de figuras del nivel (1 salvo en la figura evolutiva). */
  get stageCount() {
    return this.level.targets?.length ?? 1;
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
   * `stage`: figuras formadas tras el movimiento; `advanced`: este movimiento ha formado una.
   * @returns {{ removed: string, group: string[], falls: Record<string, number>, status: string, stage: number, advanced: boolean } | null}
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
    const before = this.stage;
    this.status = this.#evaluate();
    return { removed: pieceId, group, falls, status: this.status, stage: this.stage, advanced: this.stage > before };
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
      stage: this.stage,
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
    this.stage = previous.stage ?? 0;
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
    const targets = this.level.targets;
    if (!targets) {
      if (matchesTarget(this.state, this.level.target)) return STATUS.WON;
    } else if (this.stage < targets.length && matchesTarget(this.state, targets[this.stage])) {
      // Cada figura tiene menos casillas que la anterior: nunca se forman dos a la vez.
      this.stage += 1;
      if (this.stage === targets.length) return STATUS.WON;
    }
    // Figura evolutiva: se pierde en cuanto ninguna secuencia completa las figuras que faltan,
    // aunque la actual aún se pueda formar (las decisiones anteriores ya impiden continuar).
    // Este modo no tiene Protección. Coste medido en los 8 retos: menos de 0,5 ms por movimiento.
    if (targets) return solveSequence(this.state, targets.slice(this.stage)).solvable ? STATUS.PLAYING : STATUS.LOST;
    const required = this.protected.size ? this.protected : null;
    return isSolvable(this.state, this.target, required) ? STATUS.PLAYING : STATUS.LOST;
  }
}
